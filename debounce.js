/**
 * 코딩 문제: `debounce` 함수 구현하기
 *
 * 문제 설명:
 * 웹 개발에서 `input` 이벤트, `resize` 이벤트, `scroll` 이벤트 등 빠르게 연속적으로 발생하는 이벤트들을 처리할 때
 * 성능 문제를 야기할 수 있습니다. 이를 해결하기 위해 특정 함수가 마지막으로 호출된 후 일정 시간이 지나야만
 * 실행되도록 하는 `debounce` 패턴을 사용합니다.
 *
 * `debounce` 함수를 구현하여 다음 요구사항을 만족하도록 하세요.
 *
 * 요구사항:
 * 1. `debounce(func, delay)` 함수를 작성하세요.
 *    - `func`: 디바운싱할 원본 함수입니다.
 *    - `delay`: `func`가 실행되기까지 기다릴 시간(밀리초)입니다.
 * 2. `debounce` 함수는 새로운 함수를 반환해야 합니다.
 * 3. 반환된 함수가 호출될 때마다, 이전 타이머가 있다면 취소하고 새로운 타이머를 설정해야 합니다.
 * 4. `delay` 시간 동안 반환된 함수가 다시 호출되지 않으면, `func`를 실행해야 합니다.
 * 5. `func`를 실행할 때, `this` 컨텍스트와 모든 인자(arguments)를 올바르게 전달해야 합니다.
 *
 * 예시 사용법:
 *
 * ```javascript
 * function logInput(text) {
 *   console.log("입력 값:", text);
 * }
 *
 * const debouncedLogInput = debounce(logInput, 500);
 *
 * // 사용자가 빠르게 타이핑하는 상황을 시뮬레이션
 * debouncedLogInput("안");
 * debouncedLogInput("안녕");
 * debouncedLogInput("안녕하");
 * debouncedLogInput("안녕하세요");
 *
 * // 500ms 후에 "입력 값: 안녕하세요"가 한 번만 출력되어야 합니다.
 * ```
 */

function debounce(func, delay) {
  // 여기에 코드를 작성하세요.
  let timer = null;
  return function (...args) {
    const context = this;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(context, args);
    }, delay);
  };
}

// 아래는 테스트를 위한 예시 코드입니다.

// 1. 기본 테스트
function logInput(text) {
  console.log("입력 값:", text);
}

const debouncedLogInput = debounce(logInput, 500);

console.log("사용자가 빠르게 타이핑합니다...");
debouncedLogInput("안");
debouncedLogInput("안녕");
debouncedLogInput("안녕하");
setTimeout(() => debouncedLogInput("안녕하세요"), 200); // 200ms 후 마지막 입력

// 2. 'this' 컨텍스트 및 인자 전달 테스트
const myObject = {
  value: 10,
  add: function (a, b) {
    console.log("this.value:", this.value);
    console.log("합계:", a + b);
  },
};

const debouncedAdd = debounce(function (...args) {
  myObject.add.apply(myObject, args);
}, 300);

setTimeout(() => {
  console.log("\n'this' 컨텍스트 및 인자 테스트...");
  debouncedAdd(5, 3);
  debouncedAdd(1, 2); // 이 호출이 최종적으로 실행되어야 함
}, 1000);
