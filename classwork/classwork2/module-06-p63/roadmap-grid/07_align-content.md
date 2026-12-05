# align-content в CSS Grid

## Що таке align-content?

`align-content` - це властивість CSS Grid, яка контролює вирівнювання рядків сітки по вертикалі всередині контейнера. Ця властивість працює, коли є вільний простір у напрямку колонок сітки.

## Можливі значення

### 1. start
```css
.grid {
  align-content: start;
}
```
Вирівнює рядки по верхньому краю контейнера.

### 2. center
```css
.grid {
  align-content: center;
}
```
Центрує рядки по вертикалі.

### 3. end
```css
.grid {
  align-content: end;
}
```
Вирівнює рядки по нижньому краю контейнера.

### 4. space-around
```css
.grid {
  align-content: space-around;
}
```
Розподіляє простір навколо кожного рядка рівномірно.

### 5. space-between
```css
.grid {
  align-content: space-between;
}
```
Розподіляє простір між рядками, притискаючи крайні рядки до країв контейнера.

### 6. space-evenly
```css
.grid {
  align-content: space-evenly;
}
```
Розподіляє простір між рядками рівномірно, включаючи простір до країв.

## Базова структура

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 200px);
  gap: 10px;
  height: 400px; /* Важливо мати фіксовану висоту */
  align-content: center;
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

### 1. Центрування контенту по вертикалі
```css
.centered-grid {
  display: grid;
  height: 100vh;
  align-content: center;
}
```

### 2. Розподіл простору
```css
.spaced-grid {
  display: grid;
  height: 500px;
  align-content: space-between;
}
```

### 3. Комбінування з justify-content
```css
.fully-centered {
  display: grid;
  height: 100vh;
  align-content: center;
  justify-content: center;
}
```

## Поради з використання

1. **Вибір значення**
   - `start`: для вирівнювання зверху
   - `center`: для центрування
   - `end`: для вирівнювання знизу
   - `space-between`: для рівномірного розподілу
   - `space-around`: для створення відступів
   - `space-evenly`: для однакових відступів

2. **Висота контейнера**
   ```css
   .grid {
     height: 400px; /* або 100vh для повної висоти вікна */
     align-content: center;
   }
   ```

3. **Комбінування властивостей**
   ```css
   .grid {
     display: grid;
     height: 100vh;
     align-content: center;
     justify-content: center;
     gap: 10px;
   }
   ```

## Найкращі практики

1. **Фіксована висота**
   - Завжди встановлюйте висоту контейнера
   - Використовуйте відносні одиниці для адаптивності

2. **Відступи**
   - Використовуйте gap для відступів між елементами
   - Додавайте padding для внутрішніх відступів

3. **Адаптивність**
   ```css
   @media (max-height: 600px) {
     .grid {
       align-content: start;
     }
   }
   ```

4. **Комбінування з іншими властивостями**
   - Поєднуйте з justify-content для повного контролю
   - Використовуйте разом з align-items для точного вирівнювання

## Приклади складних макетів

### 1. Повноекранний центрований макет
```css
.fullscreen-grid {
  display: grid;
  height: 100vh;
  grid-template-columns: repeat(3, 200px);
  align-content: center;
  justify-content: center;
  gap: 20px;
}
```

### 2. Адаптивний макет з відступами
```css
.responsive-grid {
  display: grid;
  min-height: 500px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  align-content: space-around;
  gap: 15px;
  padding: 20px;
}
```
