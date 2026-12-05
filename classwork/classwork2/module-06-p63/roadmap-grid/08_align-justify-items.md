# Вирівнювання елементів в CSS Grid: align-items та justify-items

## Що таке align-items та justify-items?

Ці властивості контролюють вирівнювання елементів всередині їх grid-комірок:
- `justify-items`: контролює вирівнювання по горизонталі
- `align-items`: контролює вирівнювання по вертикалі

## Можливі значення

### justify-items

1. **start**
```css
.grid {
  justify-items: start;
}
```
Вирівнює елементи по лівому краю комірки.

2. **center**
```css
.grid {
  justify-items: center;
}
```
Центрує елементи по горизонталі.

3. **end**
```css
.grid {
  justify-items: end;
}
```
Вирівнює елементи по правому краю комірки.

4. **stretch**
```css
.grid {
  justify-items: stretch;
}
```
Розтягує елементи на всю ширину комірки.

### align-items

1. **start**
```css
.grid {
  align-items: start;
}
```
Вирівнює елементи по верхньому краю комірки.

2. **center**
```css
.grid {
  align-items: center;
}
```
Центрує елементи по вертикалі.

3. **end**
```css
.grid {
  align-items: end;
}
```
Вирівнює елементи по нижньому краю комірки.

4. **stretch**
```css
.grid {
  align-items: stretch;
}
```
Розтягує елементи на всю висоту комірки.

## Скорочений запис: place-items

```css
.grid {
  place-items: center; /* Центрує по обох осях */
  /* Еквівалентно: */
  align-items: center;
  justify-items: center;
}
```

## Індивідуальне вирівнювання: align-self та justify-self

```css
.item {
  align-self: end;
  justify-self: end;
}
```

## Базова структура

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 200px);
  gap: 10px;
  height: 400px;
  justify-items: end;
  align-items: start;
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
```

## Практичні випадки використання

### 1. Центрування всіх елементів
```css
.centered-grid {
  display: grid;
  place-items: center;
}
```

### 2. Вирівнювання по краях
```css
.edge-aligned {
  display: grid;
  justify-items: end;
  align-items: start;
}
```

### 3. Змішане вирівнювання
```css
.mixed-alignment {
  display: grid;
  justify-items: center;
  align-items: stretch;
}
```

## Поради з використання

1. **Вибір значень**
   - Використовуйте `start/end` для чіткого вирівнювання
   - `center` для центрування
   - `stretch` для заповнення простору

2. **Комбінування властивостей**
   ```css
   .grid {
     justify-items: center;
     align-items: start;
     gap: 10px;
   }
   ```

3. **Індивідуальне вирівнювання**
   ```css
   .special-item {
     justify-self: end;
     align-self: center;
   }
   ```

## Найкращі практики

1. **Консистентність**
   - Дотримуйтесь єдиного підходу до вирівнювання
   - Використовуйте place-items для однакового вирівнювання

2. **Адаптивність**
   ```css
   @media (max-width: 768px) {
     .grid {
       justify-items: stretch;
     }
   }
   ```

3. **Комбінування з іншими властивостями Grid**
   - Враховуйте взаємодію з gap
   - Поєднуйте з grid-template-areas

4. **Оптимізація**
   - Використовуйте shorthand властивості
   - Застосовуйте CSS-змінні для гнучкості

## Приклади складних макетів

### 1. Адаптивна галерея
```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  place-items: center;
  gap: 20px;
}
```

### 2. Асиметричний макет
```css
.asymmetric {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  justify-items: start;
  align-items: center;
}

.asymmetric .featured {
  justify-self: stretch;
  align-self: stretch;
}
```
