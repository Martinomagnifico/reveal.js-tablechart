<!-- .slide: class="title-slide" -->

# Tablechart <!-- .element: class="title" -->

### for Reveal.js: Using Markdown <!-- .element: class="subtitle" -->

<div class="hero" data-chart-sequence>

| | |
| --- | --- |
| One | 1 |
| Two | 2 |
| Three | 3 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" -->

| | |
| --- | --- |
| One | 1 |
| Two | 1 |
| Three | 1 |
<!-- .element: class="tablechart" data-chart="donut" data-chart-fit="fill" -->

| | |
| --- | --- |
| **One** | 1 |
| Two | 2 |
| **Three** | 3 |
<!-- .element: class="tablechart" data-chart="waterfall" data-chart-fit="fill" -->

</div>

---

## A chart

----

### A Markdown table

A Markdown table becomes a chart if an element comment after it sets `data-chart`.

<div class="split r-stretch">

| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" -->

```markdown [6]
| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: data-chart="column" -->
```

</div>

----

### A caption

If a paragraph after the table starts with `: `, it is the caption.

<div class="split r-stretch">

| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" -->

: **Apples picked**  
thousands

```markdown [8-9]
| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: data-chart="column" -->

: **Apples picked**  
thousands
```

</div>

----

### As large as the slide

With `class="r-stretch" data-chart-fit="fill"`, a chart fills the height left on the slide.

| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
| Winter | 91 |
<!-- .element: class="tablechart r-stretch" data-chart="column" data-chart-fit="fill" data-chart-axis data-chart-grid -->

----

### Next to other content

`r-stretch` only works on an element directly in the slide. If the chart is in a column of a grid or flex row, `r-stretch` goes on that row. With `data-chart-fit="fill"`, the chart fills its column.

<div class="split r-stretch">

| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" -->

```markdown [1,8]
<div class="columns r-stretch">

| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: data-chart="column" data-chart-fit="fill" -->

</div>
```

</div>

---

## Chart types

----

### Bar

The value of `data-chart` is the type of chart.

<div class="split r-stretch">

| Variety | Apples |
| --- | --- |
| Elstar | 62 |
| Jonagold | 48 |
| Braeburn | 35 |
| Gala | 27 |
<!-- .element: class="tablechart" data-chart="bar" data-chart-fit="fill" -->

```markdown [7]
| Variety | Apples |
| --- | --- |
| Elstar | 62 |
| Jonagold | 48 |
| Braeburn | 35 |
| Gala | 27 |
<!-- .element: data-chart="bar" -->
```

</div>

----

### Line

Each value column is a line. The column header is the name of the line.

<div class="split r-stretch">

| Year | North | South |
| --- | --- | --- |
| 2016 | 41 | 30 |
| 2019 | 58 | 39 |
| 2022 | 77 | 52 |
| 2025 | 105 | 61 |
<!-- .element: class="tablechart" data-chart="line" data-chart-fit="fill" -->

: **Apples per tree**

```markdown [1,7]
| Year | North | South |
| --- | --- | --- |
| 2016 | 41 | 30 |
| 2019 | 58 | 39 |
| 2022 | 77 | 52 |
| 2025 | 105 | 61 |
<!-- .element: data-chart="line" -->

: **Apples per tree**
```

</div>

----

### Highlight a line

If a header is bold, the other lines are fainter.

<div class="split r-stretch">

| Year | **North** | South | East |
| --- | --- | --- | --- |
| 2016 | 41 | 30 | 22 |
| 2019 | 58 | 39 | 35 |
| 2022 | 77 | 52 | 41 |
| 2025 | 105 | 61 | 70 |
<!-- .element: class="tablechart" data-chart="line" data-chart-fit="fill" -->

: **Apples per tree**

```markdown [1]
| Year | **North** | South | East |
| --- | --- | --- | --- |
| 2016 | 41 | 30 | 22 |
| 2019 | 58 | 39 | 35 |
| 2022 | 77 | 52 | 41 |
| 2025 | 105 | 61 | 70 |
<!-- .element: data-chart="line" -->

: **Apples per tree**
```

</div>

----

### Area

<div class="split r-stretch">

| Month | Juice | Cider |
| --- | --- | --- |
| Aug | 12 | 4 |
| Sep | 38 | 15 |
| Oct | 52 | 28 |
| Nov | 30 | 22 |
| Dec | 14 | 9 |
<!-- .element: class="tablechart" data-chart="area" data-chart-fit="fill" data-chart-stack -->

: **Litres pressed**  
thousands

```markdown [8]
| Month | Juice | Cider |
| --- | --- | --- |
| Aug | 12 | 4 |
| Sep | 38 | 15 |
| Oct | 52 | 28 |
| Nov | 30 | 22 |
| Dec | 14 | 9 |
<!-- .element: data-chart="area" data-chart-stack -->

: **Litres pressed**  
thousands
```

</div>

----

### Waterfall

If a row name is bold, the row is a total. This is the same as `data-kind="total"` in HTML.

<div class="split r-stretch">

| Step | Apples |
| --- | --- |
| **Picked** | 74.5 |
| Windfalls | 28.2 |
| Bruised | -16.1 |
| Peelings | -13.3 |
| **Pressed** | 73.3 |
<!-- .element: class="tablechart" data-chart="waterfall" data-chart-fit="fill" -->

```markdown [3,7,8]
| Step | Apples |
| --- | --- |
| **Picked** | 74.5 |
| Windfalls | 28.2 |
| Bruised | -16.1 |
| Peelings | -13.3 |
| **Pressed** | 73.3 |
<!-- .element: data-chart="waterfall" -->
```

</div>

----

### Donut and pie

On a donut, a bold row is the total in the middle. If you want a pie, set `data-chart="pie"`.

<div class="split r-stretch">

| Use | Apples |
| --- | --- |
| **Picked** | 68.7 |
| Juiced | 38.2 |
| Eaten fresh | 18.1 |
| Sold whole | 12.4 |
<!-- .element: class="tablechart" data-chart="donut" data-chart-fit="fill" -->

```markdown [3,7]
| Use | Apples |
| --- | --- |
| **Picked** | 68.7 |
| Juiced | 38.2 |
| Eaten fresh | 18.1 |
| Sold whole | 12.4 |
<!-- .element: data-chart="donut" -->
```

</div>

----

### Scatter

The first value column goes across, the second goes up.

<div class="split r-stretch">

| Variety | Harvest per tree (kg) | Price per kg (€) |
| --- | --- | --- |
| Elstar | 62 | 1.20 |
| Jonagold | 75 | 1.05 |
| Braeburn | 48 | 1.45 |
| Gala | 55 | 1.30 |
| Cox | 35 | 1.85 |
| Discovery | 30 | 1.75 |
<!-- .element: class="tablechart" data-chart="scatter" data-chart-fit="fill" -->

```markdown [9]
| Variety | Harvest per tree (kg) | Price per kg (€) |
| --- | --- | --- |
| Elstar | 62 | 1.20 |
| Jonagold | 75 | 1.05 |
| Braeburn | 48 | 1.45 |
| Gala | 55 | 1.30 |
| Cox | 35 | 1.85 |
| Discovery | 30 | 1.75 |
<!-- .element: data-chart="scatter" -->
```

</div>

----

### Diverging

If a header cell has `data-side="left"`, that answer goes left of the middle line. Reveal's element comment in the cell sets it.

<div class="split r-stretch">

| | Not important <!-- .element: data-side="left" --> | Not very important <!-- .element: data-side="left" --> | Important | Very important |
| --- | --- | --- | --- | --- |
| Taste | 3% | 7% | 22% | 68% |
| Price | 12% | 18% | 35% | 35% |
| Grown nearby | 23% | 27% | 30% | 20% |
| Organic | 37% | 28% | 20% | 15% |
<!-- .element: class="tablechart" data-chart="diverging" data-chart-fit="fill" -->

: **How important is this when you buy apples?**

```markdown [1,7]
| | Not important <!-- .element: data-side="left" --> | Not very important <!-- .element: data-side="left" --> | Important | Very important |
| --- | --- | --- | --- | --- |
| Taste | 3% | 7% | 22% | 68% |
| Price | 12% | 18% | 35% | 35% |
| Grown nearby | 23% | 27% | 30% | 20% |
| Organic | 37% | 28% | 20% | 15% |
<!-- .element: data-chart="diverging" -->

: **How important is this when you buy apples?**
```

</div>

----

### Candlestick

The value columns are the open, high, low and close of each row. If the close is higher than the open, the candle is green. If it is lower, the candle is red.

<div class="split r-stretch">

| Day | Open | High | Low | Close |
| --- | --- | --- | --- | --- |
| 2 Mar | 24.00 | 24.55 | 23.71 | 24.38 |
| 3 Mar | 24.41 | 24.62 | 23.58 | 23.74 |
| 4 Mar | 23.70 | 24.46 | 23.52 | 24.29 |
| 5 Mar | 24.33 | 25.08 | 24.18 | 24.91 |
| 6 Mar | 24.95 | 25.12 | 24.21 | 24.36 |
| 9 Mar | 24.40 | 24.58 | 23.86 | 24.02 |
| 10 Mar | 24.05 | 24.97 | 23.94 | 24.83 |
<!-- .element: class="tablechart candles" data-chart="candlestick" data-chart-fit="fill" -->

: **The price of an orchard share**  
euro, per day

```markdown [10]
| Day | Open | High | Low | Close |
| --- | --- | --- | --- | --- |
| 2 Mar | 24.00 | 24.55 | 23.71 | 24.38 |
| 3 Mar | 24.41 | 24.62 | 23.58 | 23.74 |
| 4 Mar | 23.70 | 24.46 | 23.52 | 24.29 |
| 5 Mar | 24.33 | 25.08 | 24.18 | 24.91 |
| 6 Mar | 24.95 | 25.12 | 24.21 | 24.36 |
| 9 Mar | 24.40 | 24.58 | 23.86 | 24.02 |
| 10 Mar | 24.05 | 24.97 | 23.94 | 24.83 |
<!-- .element: data-chart="candlestick" -->
```

</div>

---

## Steps

A chart can come on one step as a whole, or build up over several steps.

----

### The whole chart on one step

If the chart has Reveal's `fragment` class, the whole chart is a step. It builds when that step comes.

<div class="split r-stretch">

| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: class="tablechart fragment" data-chart="column" data-chart-fit="fill" -->

```markdown [6]
| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: class="fragment" data-chart="column" -->
```

</div>

----

### Every row on a step

If the chart has `data-fragment`, each row comes on a step of its own.

<div class="split r-stretch">

| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" data-fragment -->

```markdown [6]
| Season | Apples |
| --- | --- |
| Spring | 58 |
| Summer | 72 |
| Autumn | 70 |
<!-- .element: data-chart="column" data-fragment -->
```

</div>

----

### Some rows on a step

If a row name is in italics, only that row comes on a step. The other rows are there from the start. Reveal's fragment comment in a cell does the same, and can set `data-fragment-index`.

<div class="split r-stretch">

| Grove | Apples |
| --- | --- |
| North | 58 |
| *South* | 72 |
| East <!-- .element: class="fragment" --> | 70 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" -->

```markdown [4-5]
| Grove | Apples |
| --- | --- |
| North | 58 |
| *South* | 72 |
| East <!-- .element: class="fragment" --> | 70 |
<!-- .element: data-chart="column" -->
```

</div>

----

### A total on a step

If a row name is in bold italics, the row is a total that comes on a step.

<div class="split r-stretch">

| Step | Apples |
| --- | --- |
| **Picked** | 74.5 |
| *Windfalls* | 28.2 |
| *Bruised* | -16.1 |
| *Peelings* | -13.3 |
| ***Pressed*** | 73.3 |
<!-- .element: class="tablechart" data-chart="waterfall" data-chart-fit="fill" -->

```markdown [4-7]
| Step | Apples |
| --- | --- |
| **Picked** | 74.5 |
| *Windfalls* | 28.2 |
| *Bruised* | -16.1 |
| *Peelings* | -13.3 |
| ***Pressed*** | 73.3 |
<!-- .element: data-chart="waterfall" -->
```

</div>

----

### A line on a step

If a column header is in italics, that line comes on a step.

<div class="split r-stretch">

| Year | North | South | *East* |
| --- | --- | --- | --- |
| 2016 | 41 | 30 | 22 |
| 2019 | 58 | 39 | 35 |
| 2022 | 77 | 52 | 41 |
| 2025 | 105 | 61 | 70 |
<!-- .element: class="tablechart" data-chart="line" data-chart-fit="fill" -->

: **Apples per tree**

```markdown [1]
| Year | North | South | *East* |
| --- | --- | --- | --- |
| 2016 | 41 | 30 | 22 |
| 2019 | 58 | 39 | 35 |
| 2022 | 77 | 52 | 41 |
| 2025 | 105 | 61 | 70 |
<!-- .element: data-chart="line" -->

: **Apples per tree**
```

</div>

---

## Annotations

----

### A list after the table

A list after the caption holds the annotations.

<div class="split r-stretch">

| Season | Litres |
| --- | --- |
| Last season | 251.5 |
| This season | 279.6 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" -->

: **Apple juice**  
thousands of litres

- bracket: +11%

```markdown [10]
| Season | Litres |
| --- | --- |
| Last season | 251.5 |
| This season | 279.6 |
<!-- .element: data-chart="column" -->

: **Apple juice**  
thousands of litres

- bracket: +11%
```

</div>

----

### Annotation options

Options go before the colon. If an item starts in italics, that text is shown above the callout.

<div class="split r-stretch">

| Year | Apples per tree |
| --- | --- |
| 2016 | 41 |
| 2019 | 58 |
| 2022 | 77 |
| 2025 | 105 |
<!-- .element: class="tablechart" data-chart="column" data-chart-fit="fill" -->

: **Apples per tree**

- trend years=9 at=0.46: *A year* +11%

```markdown [11]
| Year | Apples per tree |
| --- | --- |
| 2016 | 41 |
| 2019 | 58 |
| 2022 | 77 |
| 2025 | 105 |
<!-- .element: data-chart="column" -->

: **Apples per tree**

- trend years=9 at=0.46: *A year* +11%
```

</div>

---

### From a JSON file

If the data is in a JSON file, the comment goes on the caption, and `data-chart-src` names the file.

<div class="split r-stretch">

: **What happened to the crop**  
thousands of apples
<!-- .element: class="tablechart" data-chart="waterfall" data-chart-fit="fill" data-chart-src="assets/data/crop.json" -->

<div class="stack">

```markdown [3]
: **What happened to the crop**  
thousands of apples
<!-- .element: data-chart="waterfall" data-chart-src="assets/data/crop.json" -->
```

```json
[
  { "label": "Picked", "value": "74.5", "kind": "total" },
  { "label": "Windfalls", "value": "28.2" },
  { "label": "Bruised", "value": "-16.1" },
  { "label": "Peelings", "value": "-13.3" },
  { "label": "Pressed", "value": "73.3", "kind": "total" }
]
```

</div>
</div>

---

#### That's it!

For everything else Tablechart does, see the [other demos](demo.html).
