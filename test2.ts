
Маленькая правка. В твоей версии Angular у `DestroyRef` отсутствует свойство `destroyed`.

В обоих файлах:

- `update-row.feature.ts`
- `generic-grid.component.ts`

**1.** Сразу после строки

```ts
private readonly destroyRef = inject(DestroyRef);
```

добавь:

```ts
private destroyed = false;

ngOnDestroy(): void {
  this.destroyed = true;
}
```

**2.** В `update-row.feature.ts`, строка 122, замени

```ts
if (this.destroyRef.destroyed) return;
```

на

```ts
if (this.destroyed) return;
```

**3.** В `generic-grid.component.ts`, строка 86, замени

```ts
if (!this.destroyRef.destroyed) this.contentProblem.set(gridProblem(problem));
```

на

```ts
if (!this.destroyed) this.contentProblem.set(gridProblem(problem));
```

Импорты менять не нужно. Обе ошибки TS2339 должны исчезнуть.
