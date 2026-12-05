# justify-content в CSS Grid

## Що таке justify-content?

`justify-content` - це властивість CSS Grid, яка контролює вирівнювання елементів сітки по горизонталі відносно контейнера. Ця властивість особливо корисна, коли розмір grid-елементів менший за розмір контейнера.

## Можливі значення

### 1. start
```css
.grid {
  justify-content: start;
}
```
Вирівнює елементи по лівому краю контейнера.

### 2. center
```css
.grid {
  justify-content: center;
}
```
Центрує елементи по горизонталі.

### 3. end
```css
.grid {
  justify-content: end;
}
```
Вирівнює елементи по правому краю контейнера.

### 4. space-around
```css
.grid {
  justify-content: space-around;
}
```
Розподіляє простір навколо кожного елемента рівномірно.

### 5. space-between
```css
.grid {
  justify-content: space-between;
}
```
Розподіляє простір між елементами, притискаючи крайні елементи до країв контейнера.

### 6. space-evenly
```css
.grid {
  justify-content: space-evenly;
}
```
Розподіляє простір між елементами рівномірно, включаючи простір до країв.

## Приклад базової структури

```css
.grid {
  display: grid;
  grid-template-columns: 150px 150px 150px;
  /* або */
  grid-template-columns: repeat(3, 1fr);
  grid-gap: 10px;
  justify-content: space-between;
}
```

## Стилізація елементів

```css
.grid div {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.3em;
  border-radius: 3px;
  background-color: #482880;
  color: #ffffff;
  font-size: 130%;
  font-weight: bold;
}

/* Стилізація непарних елементів */
.grid div:nth-child(odd) {
  background-color: #1769aa;
}
```

## Практичні випадки використання

### 1. Центрування контенту
```css
.centered-grid {
  display: grid;
  grid-template-columns: repeat(3, 150px);
  justify-content: center;
}
```

### 2. Розподіл простору
```css
.spaced-grid {
  display: grid;
  grid-template-columns: repeat(3, 150px);
  justify-content: space-between;
}
```

### 3. Адаптивне вирівнювання
```css
@media (min-width: 768px) {
  .responsive-grid {
    justify-content: space-around;
  }
}
```

## Поради з використання

1. **Вибір значення**
   - `start`: для лівостороннього вирівнювання
   - `center`: для центрування
   - `end`: для правостороннього вирівнювання
   - `space-between`: для рівномірного розподілу
   - `space-around`: для створення відступів
   - `space-evenly`: для однакових відступів

2. **Комбінування з іншими властивостями**
   ```css
   .grid {
     display: grid;
     grid-template-columns: repeat(3, 150px);
     justify-content: center;
     gap: 10px;
     padding: 20px;
   }
   ```

3. **Респонсивність**
   ```css
   @media (max-width: 768px) {
     .grid {
       justify-content: start;
       grid-template-columns: repeat(2, 1fr);
     }
   }
   ```

## Найкращі практики

1. **Визначення розмірів**
   - Використовуйте фіксовані розміри для точного контролю
   - Застосовуйте fr одиниці для гнучкості

2. **Відступи**
   - Використовуйте gap для відступів між елементами
   - Додавайте padding для внутрішніх відступів

3. **Адаптивність**
   - Враховуйте різні розміри екранів
   - Змінюйте вирівнювання залежно від контексту

4. **Доступність**
   - Забезпечте логічний порядок елементів
   - Перевірте читабельність при різних вирівнюваннях
