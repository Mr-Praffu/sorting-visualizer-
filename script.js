const algorithms = {
  bubble: {
    name: "Bubble Sort",
    best: "O(n)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
    description: "Bubble Sort repeatedly compares neighboring values and swaps them when they are in the wrong order. After every pass, the largest remaining value rises to its final position.",
    steps: ["Compare adjacent bars from left to right.", "Swap when the left value is larger.", "Lock the largest value at the end of each pass.", "Stop early if a full pass has no swaps."],
    note: "Best case is linear when the array is already sorted and the optimized version detects no swaps."
  },
  selection: {
    name: "Selection Sort",
    best: "O(n^2)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
    description: "Selection Sort scans the unsorted area to find the smallest value, then places it at the front. It performs few swaps but still checks many pairs.",
    steps: ["Treat the left side as sorted.", "Find the smallest item in the unsorted side.", "Swap it into the next sorted position.", "Repeat until every position is fixed."],
    note: "Selection Sort always scans the remaining array, so best and worst time stay quadratic."
  },
  insertion: {
    name: "Insertion Sort",
    best: "O(n)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
    description: "Insertion Sort builds a sorted section one item at a time. Each new value shifts left until it reaches the correct place.",
    steps: ["Start with the second value as the key.", "Compare it with values on the left.", "Shift larger values one step right.", "Insert the key into the opened position."],
    note: "It is excellent for small or nearly sorted data because few shifts are needed."
  },
  merge: {
    name: "Merge Sort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)",
    description: "Merge Sort divides the array into smaller halves, sorts each half, then merges sorted pieces back together in order.",
    steps: ["Split the array until each piece has one item.", "Sort the left and right halves recursively.", "Compare the front values of both halves.", "Write the smaller value back into the main array."],
    note: "Its time is consistently O(n log n), but it needs extra memory while merging."
  },
  quick: {
    name: "Quick Sort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n^2)",
    space: "O(log n)",
    description: "Quick Sort chooses a pivot, moves smaller values to one side and larger values to the other, then sorts both sides recursively.",
    steps: ["Choose a pivot value.", "Partition smaller values before the pivot.", "Place the pivot in its final position.", "Repeat on the left and right partitions."],
    note: "A poor pivot can create very uneven partitions, which causes the quadratic worst case."
  },
  heap: {
    name: "Heap Sort",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(1)",
    description: "Heap Sort first turns the array into a max heap. It then repeatedly moves the largest value to the end and repairs the heap.",
    steps: ["Build a max heap from the array.", "Swap the root with the last unsorted value.", "Reduce the heap size.", "Heapify the root to restore heap order."],
    note: "It gives reliable O(n log n) time and sorts in place, though it is not stable."
  },
  shell: {
    name: "Shell Sort",
    best: "O(n log n)",
    average: "O(n^1.5)",
    worst: "O(n^2)",
    space: "O(1)",
    description: "Shell Sort improves insertion sort by comparing values far apart first. The gap shrinks until the final pass becomes a normal insertion sort.",
    steps: ["Choose a large gap.", "Insertion-sort values that are gap distance apart.", "Shrink the gap.", "Finish with gap 1 for a nearly sorted array."],
    note: "Complexity depends on the gap sequence; this project uses the classic halving gap."
  },
  cocktail: {
    name: "Cocktail Sort",
    best: "O(n)",
    average: "O(n^2)",
    worst: "O(n^2)",
    space: "O(1)",
    description: "Cocktail Sort is a two-direction Bubble Sort. It moves large values right on a forward pass and small values left on a backward pass.",
    steps: ["Bubble the largest value toward the right.", "Reduce the right boundary.", "Bubble the smallest value toward the left.", "Reduce the left boundary and repeat."],
    note: "It can handle values moving in both directions better than basic Bubble Sort, but remains quadratic overall."
  }
};

const state = {
  array: [],
  pattern: "random",
  running: false,
  cancelled: false,
  comparisons: 0,
  swaps: 0,
  passes: 0
};

const DEMO_ARRAY = [7, 3, 9, 4, 10, 1, 5, 2, 6, 8];

const elements = {
  algorithm: document.getElementById("algorithm"),
  size: document.getElementById("size"),
  speed: document.getElementById("speed"),
  sizeValue: document.getElementById("sizeValue"),
  speedValue: document.getElementById("speedValue"),
  bars: document.getElementById("bars"),
  arrayTiles: document.getElementById("arrayTiles"),
  arrayCode: document.getElementById("arrayCode"),
  generateBtn: document.getElementById("generateBtn"),
  shuffleBtn: document.getElementById("shuffleBtn"),
  sortBtn: document.getElementById("sortBtn"),
  stopBtn: document.getElementById("stopBtn"),
  operationText: document.getElementById("operationText"),
  comparisons: document.getElementById("comparisons"),
  swaps: document.getElementById("swaps"),
  passes: document.getElementById("passes"),
  algorithmTitle: document.getElementById("algorithmTitle"),
  explainTitle: document.getElementById("explainTitle"),
  description: document.getElementById("description"),
  steps: document.getElementById("steps"),
  bestCase: document.getElementById("bestCase"),
  avgCase: document.getElementById("avgCase"),
  worstCase: document.getElementById("worstCase"),
  spaceCase: document.getElementById("spaceCase"),
  complexityNote: document.getElementById("complexityNote")
};

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeArray() {
  const size = Number(elements.size.value);
  if (state.pattern === "demo") {
    state.array = [...DEMO_ARRAY];
    elements.size.value = DEMO_ARRAY.length;
    elements.sizeValue.textContent = DEMO_ARRAY.length;
  } else if (state.pattern === "reverse") {
    state.array = Array.from({ length: size }, (_, index) => size - index).map(value => Math.round((value / size) * 98) + 2);
  } else if (state.pattern === "nearly") {
    state.array = Array.from({ length: size }, (_, index) => Math.round(((index + 1) / size) * 98) + 2);
    for (let i = 0; i < Math.max(2, Math.floor(size * 0.12)); i++) {
      const a = randomInt(0, size - 1);
      const b = randomInt(0, size - 1);
      [state.array[a], state.array[b]] = [state.array[b], state.array[a]];
    }
  } else if (state.pattern === "few") {
    const values = [16, 28, 42, 58, 74, 90];
    state.array = Array.from({ length: size }, () => values[randomInt(0, values.length - 1)]);
  } else {
    state.array = Array.from({ length: size }, () => randomInt(6, 100));
  }
  resetStats();
  render();
}

function shuffleArray() {
  for (let i = state.array.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [state.array[i], state.array[j]] = [state.array[j], state.array[i]];
  }
  resetStats();
  render();
}

function resetStats() {
  state.comparisons = 0;
  state.swaps = 0;
  state.passes = 0;
  updateStats();
}

function updateStats() {
  elements.comparisons.textContent = state.comparisons;
  elements.swaps.textContent = state.swaps;
  elements.passes.textContent = state.passes;
}

function render(active = [], swapping = [], sorted = [], pivot = -1) {
  const gap = state.array.length > 60 ? 2 : 4;
  const maxValue = Math.max(...state.array, 1);
  elements.bars.style.setProperty("--bar-gap", `${gap}px`);
  elements.bars.innerHTML = state.array.map((value, index) => {
    const classes = ["bar"];
    if (active.includes(index)) classes.push("active");
    if (swapping.includes(index)) classes.push("swap");
    if (sorted.includes(index)) classes.push("sorted");
    if (pivot === index) classes.push("pivot");
    const height = Math.max(8, Math.round((value / maxValue) * 96));
    return `<div class="${classes.join(" ")}" style="--height:${height}%;" title="${value}"></div>`;
  }).join("");
  elements.arrayCode.textContent = `arr[] = {${state.array.join(", ")}}`;
  elements.arrayTiles.innerHTML = state.array.map((value, index) => {
    const classes = ["array-tile"];
    if (active.includes(index)) classes.push("active");
    if (swapping.includes(index)) classes.push("swap");
    if (sorted.includes(index)) classes.push("sorted");
    if (pivot === index) classes.push("pivot");
    return `<div class="${classes.join(" ")}">${value}</div>`;
  }).join("");
}

function setOperation(text) {
  elements.operationText.textContent = text;
}

function delay() {
  const speed = Number(elements.speed.value);
  return new Promise(resolve => setTimeout(resolve, 240 - speed * 2.15));
}

async function pause(active = [], swapping = [], sorted = [], pivot = -1, message = "") {
  if (state.cancelled) throw new Error("cancelled");
  if (message) setOperation(message);
  render(active, swapping, sorted, pivot);
  await delay();
  if (state.cancelled) throw new Error("cancelled");
}

async function markAllSorted() {
  for (let i = 0; i < state.array.length; i++) {
    await pause([], [], Array.from({ length: i + 1 }, (_, index) => index), -1, "Final sweep: every bar is now in sorted order.");
  }
}

async function bubbleSort() {
  const n = state.array.length;
  const sorted = [];
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    state.passes++;
    for (let j = 0; j < n - i - 1; j++) {
      state.comparisons++;
      updateStats();
      await pause([j, j + 1], [], sorted, -1, `Comparing ${state.array[j]} and ${state.array[j + 1]}.`);
      if (state.array[j] > state.array[j + 1]) {
        [state.array[j], state.array[j + 1]] = [state.array[j + 1], state.array[j]];
        state.swaps++;
        swapped = true;
        updateStats();
        await pause([], [j, j + 1], sorted, -1, "Swapping adjacent values because they are out of order.");
      }
    }
    sorted.unshift(n - i - 1);
    if (!swapped) break;
  }
}

async function selectionSort() {
  const n = state.array.length;
  const sorted = [];
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    state.passes++;
    for (let j = i + 1; j < n; j++) {
      state.comparisons++;
      updateStats();
      await pause([min, j], [], sorted, -1, `Searching for the smallest value from index ${i}.`);
      if (state.array[j] < state.array[min]) min = j;
    }
    if (min !== i) {
      [state.array[i], state.array[min]] = [state.array[min], state.array[i]];
      state.swaps++;
      updateStats();
      await pause([], [i, min], sorted, -1, "Placing the smallest unsorted value at the front.");
    }
    sorted.push(i);
  }
}

async function insertionSort() {
  const sorted = [0];
  for (let i = 1; i < state.array.length; i++) {
    const key = state.array[i];
    let j = i - 1;
    state.passes++;
    await pause([i], [], sorted, -1, `Taking ${key} as the key and moving it left if needed.`);
    while (j >= 0 && state.array[j] > key) {
      state.comparisons++;
      state.array[j + 1] = state.array[j];
      state.swaps++;
      updateStats();
      await pause([j, j + 1], [j + 1], sorted, -1, "Shifting a larger value to the right.");
      j--;
    }
    if (j >= 0) state.comparisons++;
    state.array[j + 1] = key;
    sorted.push(i);
    updateStats();
    await pause([j + 1], [], sorted, -1, "Inserting the key into its correct position.");
  }
}

async function mergeSort(start = 0, end = state.array.length - 1) {
  if (start >= end) return;
  const mid = Math.floor((start + end) / 2);
  await mergeSort(start, mid);
  await mergeSort(mid + 1, end);
  await merge(start, mid, end);
}

async function merge(start, mid, end) {
  const left = state.array.slice(start, mid + 1);
  const right = state.array.slice(mid + 1, end + 1);
  let i = 0;
  let j = 0;
  let k = start;
  state.passes++;
  while (i < left.length && j < right.length) {
    state.comparisons++;
    updateStats();
    await pause([start + i, mid + 1 + j], [], range(start, end), -1, "Merging two sorted halves by choosing the smaller front value.");
    if (left[i] <= right[j]) {
      state.array[k++] = left[i++];
    } else {
      state.array[k++] = right[j++];
    }
    state.swaps++;
    updateStats();
    await pause([k - 1], [k - 1], range(start, end), -1, "Writing the selected value back into the main array.");
  }
  while (i < left.length) {
    state.array[k++] = left[i++];
    state.swaps++;
    updateStats();
    await pause([k - 1], [k - 1], range(start, end), -1, "Copying the remaining left-side value.");
  }
  while (j < right.length) {
    state.array[k++] = right[j++];
    state.swaps++;
    updateStats();
    await pause([k - 1], [k - 1], range(start, end), -1, "Copying the remaining right-side value.");
  }
}

async function quickSort(low = 0, high = state.array.length - 1) {
  if (low < high) {
    const pi = await partition(low, high);
    await quickSort(low, pi - 1);
    await quickSort(pi + 1, high);
  }
}

async function partition(low, high) {
  const pivotValue = state.array[high];
  let i = low - 1;
  state.passes++;
  for (let j = low; j < high; j++) {
    state.comparisons++;
    updateStats();
    await pause([j], [], [], high, `Comparing ${state.array[j]} with pivot ${pivotValue}.`);
    if (state.array[j] < pivotValue) {
      i++;
      [state.array[i], state.array[j]] = [state.array[j], state.array[i]];
      state.swaps++;
      updateStats();
      await pause([], [i, j], [], high, "Moving a smaller value to the left partition.");
    }
  }
  [state.array[i + 1], state.array[high]] = [state.array[high], state.array[i + 1]];
  state.swaps++;
  updateStats();
  await pause([], [i + 1, high], [], i + 1, "Placing the pivot between the two partitions.");
  return i + 1;
}

async function heapSort() {
  const n = state.array.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    await heapify(n, i);
  }
  const sorted = [];
  for (let i = n - 1; i > 0; i--) {
    [state.array[0], state.array[i]] = [state.array[i], state.array[0]];
    sorted.unshift(i);
    state.swaps++;
    state.passes++;
    updateStats();
    await pause([], [0, i], sorted, -1, "Moving the largest heap value to the sorted end.");
    await heapify(i, 0, sorted);
  }
}

async function heapify(size, root, sorted = []) {
  let largest = root;
  const left = 2 * root + 1;
  const right = 2 * root + 2;
  if (left < size) {
    state.comparisons++;
    await pause([largest, left], [], sorted, -1, "Checking the left child in the heap.");
    if (state.array[left] > state.array[largest]) largest = left;
  }
  if (right < size) {
    state.comparisons++;
    await pause([largest, right], [], sorted, -1, "Checking the right child in the heap.");
    if (state.array[right] > state.array[largest]) largest = right;
  }
  updateStats();
  if (largest !== root) {
    [state.array[root], state.array[largest]] = [state.array[largest], state.array[root]];
    state.swaps++;
    updateStats();
    await pause([], [root, largest], sorted, -1, "Swapping to restore max-heap order.");
    await heapify(size, largest, sorted);
  }
}

async function shellSort() {
  const n = state.array.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    state.passes++;
    for (let i = gap; i < n; i++) {
      const temp = state.array[i];
      let j = i;
      await pause([i, i - gap], [], [], -1, `Gap ${gap}: comparing items that are far apart first.`);
      while (j >= gap && state.array[j - gap] > temp) {
        state.comparisons++;
        state.array[j] = state.array[j - gap];
        state.swaps++;
        updateStats();
        await pause([j, j - gap], [j], [], -1, "Shifting a gap-group value to the right.");
        j -= gap;
      }
      state.array[j] = temp;
      updateStats();
    }
  }
}

async function cocktailSort() {
  let start = 0;
  let end = state.array.length - 1;
  let swapped = true;
  const sorted = [];
  while (swapped) {
    swapped = false;
    state.passes++;
    for (let i = start; i < end; i++) {
      state.comparisons++;
      updateStats();
      await pause([i, i + 1], [], sorted, -1, "Forward pass: pushing larger values right.");
      if (state.array[i] > state.array[i + 1]) {
        [state.array[i], state.array[i + 1]] = [state.array[i + 1], state.array[i]];
        state.swaps++;
        swapped = true;
        updateStats();
        await pause([], [i, i + 1], sorted, -1, "Swapping during the forward pass.");
      }
    }
    sorted.unshift(end);
    end--;
    if (!swapped) break;
    swapped = false;
    for (let i = end; i > start; i--) {
      state.comparisons++;
      updateStats();
      await pause([i - 1, i], [], sorted, -1, "Backward pass: pushing smaller values left.");
      if (state.array[i - 1] > state.array[i]) {
        [state.array[i - 1], state.array[i]] = [state.array[i], state.array[i - 1]];
        state.swaps++;
        swapped = true;
        updateStats();
        await pause([], [i - 1, i], sorted, -1, "Swapping during the backward pass.");
      }
    }
    sorted.push(start);
    start++;
  }
}

function range(start, end) {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function updateAlgorithmInfo() {
  const data = algorithms[elements.algorithm.value];
  elements.algorithmTitle.textContent = data.name;
  elements.explainTitle.textContent = data.name;
  elements.description.textContent = data.description;
  elements.bestCase.textContent = data.best;
  elements.avgCase.textContent = data.average;
  elements.worstCase.textContent = data.worst;
  elements.spaceCase.textContent = data.space;
  elements.complexityNote.textContent = data.note;
  elements.steps.innerHTML = data.steps.map((step, index) => `
    <div class="step">
      <span>${index + 1}</span>
      <p>${step}</p>
    </div>
  `).join("");
}

function setControlsDisabled(disabled) {
  elements.algorithm.disabled = disabled;
  elements.size.disabled = disabled;
  elements.generateBtn.disabled = disabled;
  elements.shuffleBtn.disabled = disabled;
  document.querySelectorAll(".pattern-btn").forEach(button => {
    button.disabled = disabled;
  });
}

async function startSort() {
  if (state.running) return;
  state.running = true;
  state.cancelled = false;
  resetStats();
  setControlsDisabled(true);
  elements.sortBtn.disabled = true;

  try {
    const selected = elements.algorithm.value;
    const runners = {
      bubble: bubbleSort,
      selection: selectionSort,
      insertion: insertionSort,
      merge: mergeSort,
      quick: quickSort,
      heap: heapSort,
      shell: shellSort,
      cocktail: cocktailSort
    };
    await runners[selected]();
    await markAllSorted();
    setOperation(`${algorithms[selected].name} complete. The full array is sorted.`);
  } catch (error) {
    if (error.message !== "cancelled") console.error(error);
    setOperation("Sorting reset. Generate a new array or start again.");
  } finally {
    state.running = false;
    state.cancelled = false;
    setControlsDisabled(false);
    elements.sortBtn.disabled = false;
  }
}

function resetSort() {
  if (state.running) {
    state.cancelled = true;
  }
  makeArray();
  setOperation("Visualizer reset with a fresh array.");
}

elements.algorithm.addEventListener("change", () => {
  updateAlgorithmInfo();
  setOperation(`${algorithms[elements.algorithm.value].name} selected. Press Start Sort to visualize it.`);
});

elements.size.addEventListener("input", () => {
  if (state.pattern === "demo") {
    state.pattern = "random";
    document.querySelectorAll(".pattern-btn").forEach(item => item.classList.remove("active"));
    document.querySelector('[data-pattern="random"]').classList.add("active");
  }
  elements.sizeValue.textContent = elements.size.value;
  makeArray();
});

elements.speed.addEventListener("input", () => {
  elements.speedValue.textContent = `${elements.speed.value}%`;
});

elements.generateBtn.addEventListener("click", makeArray);
elements.shuffleBtn.addEventListener("click", shuffleArray);
elements.sortBtn.addEventListener("click", startSort);
elements.stopBtn.addEventListener("click", resetSort);

document.querySelectorAll(".pattern-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".pattern-btn").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    state.pattern = button.dataset.pattern;
    makeArray();
    setOperation(`${button.textContent} data pattern loaded.`);
  });
});

updateAlgorithmInfo();
makeArray();
