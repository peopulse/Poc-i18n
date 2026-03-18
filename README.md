# POC i18n — Transloco

Ce POC explore l'intégration de [Transloco](https://jsverse.github.io/transloco/) (`@jsverse/transloco`) comme solution d'internationalisation dans une application Angular. Les langues supportées sont le **français** (par défaut) et l'**anglais**.

---

## Configuration de base

La configuration est centralisée dans `apps/app/src/app/transloco/transloco.config.ts` :

```ts
availableLangs: ['fr', 'en'],
defaultLang: 'fr',
fallbackLang: 'fr',
missingHandler: { useFallbackTranslation: true }, // utilise la langue de fallback si une clé est manquante
reRenderOnLangChange: true,                        // re-render automatique au changement de langue
flatten: { aot: !isDevMode() },                    // optimisation AOT en production
```

Le loader HTTP (`TranslocoHttpLoader`) charge les fichiers de traduction globaux depuis `/assets/i18n/{lang}.json`.

L'ensemble est fourni dans `app.config.ts` via `provideTransloco(translocoOptions)`.

---

## Deux sources de traductions

### 1. Traductions globales (app-level)

Fichiers situés dans `apps/app/public/i18n/{fr,en}.json`, servis comme assets statiques et chargés via HTTP au démarrage. Ils contiennent les traductions partagées à toute l'application (menu, message d'accueil, etc.).

### 2. Traductions scopées (lib-level)

Chaque lib nx peut embarquer ses propres fichiers de traduction dans `src/lib/i18n/{fr,en}.json`. Ces fichiers sont **chargés de façon lazy** uniquement lorsque la route concernée est visitée, via `provideTranslocoScope` dans le fichier de routes de la lib :

```ts
// libs/feature-home/src/lib/home.routes.ts
provideTranslocoScope({
  scope: 'home',
  loader: {
    fr: () => import('./i18n/fr.json'),
    en: () => import('./i18n/en.json'),
  },
})
```

Le `scope` définit le préfixe à utiliser dans les templates pour accéder aux clés de cette lib. Cette approche permet d'isoler les traductions dans chaque lib, évitant un seul fichier de traduction monolithique au niveau de l'app.

---

## Utilisation dans les templates

### Directive `*transloco`

La directive `*transloco` expose une fonction `t()` pour traduire les clés. L'option `prefix` évite de répéter le scope à chaque appel :

```html
<!-- Sans prefix : accès aux traductions globales -->
<ng-container *transloco="let t">
  <h1>{{ t('GREETING_MESSAGE') }}</h1>
</ng-container>

<!-- Avec prefix : accès aux traductions du scope 'home' -->
<ng-container *transloco="let t; prefix: 'home'">
  <h2>{{ t('TITLE') }}</h2>
</ng-container>
```

### Clés imbriquées et interpolation de paramètres

Les fichiers JSON supportent les objets imbriqués et les variables :

```json
"USER": {
  "NAME": "Nom : {{ name }}",
  "LANG": "Langue : {{ lang }}"
}
```

```html
<p>{{ t('USER.NAME', { name: user.name }) }}</p>
```

### Pipe `transloco`

Pour les cas simples où la directive n'est pas nécessaire :

```html
<p>{{ 'PIPE' | transloco }}</p>
```

---

## Messages ICU (pluralisation et conditions)

Transloco supporte le format [ICU](https://unicode-org.github.io/icu/userguide/format_parse/messages/) via le plugin `@jsverse/transloco-messageformat` (`provideTranslocoMessageformat()`). Cela permet d'exprimer des règles de pluralisation directement dans les fichiers JSON :

```json
"COUNT": "{count, plural, =0 {aucun élément} one {# élément} other {# éléments}}"
```

```html
<p>{{ t('COUNT', { count: form.count().value() }) }}</p>
```

Le format ICU gère automatiquement les règles grammaticales de chaque langue — la règle de pluralisation diffère entre `fr.json` et `en.json`.

---

## Préchargement des langues

### Préchargement statique

Via `@jsverse/transloco-preload-langs`, on peut précharger des langues dès le démarrage (ne concerne que les fichiers globaux de `public/i18n/`) :

```ts
provideTranslocoPreloadLangs(['en', 'fr'])
```

### Détection de la langue du navigateur

Un `provideAppInitializer` personnalisé (`providePreloadUserLang`) lit `navigator.language` au démarrage et définit la langue active si elle fait partie des langues disponibles :

```ts
const lang = navigator.language.split('-')[0]; // ex: 'fr-FR' → 'fr'
if (availableLangs.includes(lang)) {
  translocoService.setActiveLang(lang);
}
```

---

## Changement de langue programmatique

`TranslocoService` expose deux outils principaux :

- `setActiveLang(lang)` — change la langue active, déclenche un re-render global
- `langChanges$` — observable qui émet à chaque changement de langue

**Exemple — changement via un select dans le template :**

```ts
selectLang(event: Event): void {
  this.translocoService.setActiveLang(event.target.value);
}
```

**Exemple — changement déclenché par la connexion d'un utilisateur** (dans `UserService`) :

```ts
private _changeLang = effect(() => {
  const user = this.user();
  if (!user) return;
  this.translocoService.setActiveLang(user.lang);
});
```

---

## Formatage localisé des nombres, dates et devises

Transloco ne gère pas nativement le formatage des nombres ou des dates. Ce POC implémente des pipes Angular personnalisées (`pure: false` pour réagir aux changements de langue) s'appuyant sur `TranslocoService.getActiveLang()` et les APIs natives `Intl` et [Luxon](https://moment.github.io/luxon/) :

| Pipe | Usage | Technologie |
|---|---|---|
| `numberI18n` | Formatage de nombre | `Intl.NumberFormat` |
| `percentI18n` | Formatage de pourcentage | `Intl.NumberFormat` |
| `currencyI18n` | Formatage monétaire | `Intl.NumberFormat` |
| `luxonDate` | Formatage de date | Luxon `.setLocale().toLocaleString()` |

```html
<p>{{ number | numberI18n }}</p>
<p>{{ percent | percentI18n }}</p>
<p>{{ currency | currencyI18n }}</p>
<p>{{ currentDate | luxonDate }}</p>
```

Ces pipes héritent optionnellement de `TranslocoReactivePipe`, une classe abstraite qui s'abonne à `langChanges$` et déclenche la détection de changements (`ChangeDetectorRef.markForCheck()`).

Le service `I18nNumberService` expose les mêmes formateurs pour usage programmatique (hors template).
