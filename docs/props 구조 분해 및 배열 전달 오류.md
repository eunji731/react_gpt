# React props와 구조 분해 정리

## 문제 상황

부모 컴포넌트에서 배열을 다음처럼 전달했다.

```jsx
<ProjectInfo project={project} />
```

이때 자식 컴포넌트가 받는 값은 배열 자체가 아니라 `props` 객체다.

```js
{
  project: [...]
}
```

그래서 아래 코드는 오류가 난다.

```jsx
function ProjectInfo(project) {
  project.map(...)
}
```

매개변수 이름을 `project`라고 적었지만, 실제로 들어온 값은 배열이 아니라 `props` 객체 전체이기 때문이다.

```js
project = {
  project: [...]
}
```

객체에는 `map()`이 없으므로 다음 오류가 발생한다.

```text
TypeError: project.map is not a function
```

---

## 방법 1: props 객체 전체 받기

```jsx
function ProjectInfo(props) {
  return props.project.map((item) => (
    <div key={item.id}>
      <h2>{item.name}</h2>
    </div>
  ));
}
```

- `props`는 전달받은 값 전체
- 배열은 `props.project`
- 따라서 `props.project.map()`을 사용

---

## 방법 2: 구조 분해해서 받기

```jsx
function ProjectInfo({ project }) {
  return project.map((item) => (
    <div key={item.id}>
      <h2>{item.name}</h2>
    </div>
  ));
}
```

`{ project }`는 `props` 객체에서 `project` 속성만 바로 꺼내는 문법이다.

아래 코드와 같은 뜻이다.

```jsx
function ProjectInfo(props) {
  const project = props.project;

  return project.map((item) => (
    <div key={item.id}>
      <h2>{item.name}</h2>
    </div>
  ));
}
```

---

## 두 방식의 차이

기능 차이는 없다.

```jsx
function ProjectInfo(props) {
  props.project.map(...)
}
```

```jsx
function ProjectInfo({ project }) {
  project.map(...)
}
```

두 번째 방식이 더 짧고 자주 사용된다.

---

## 헷갈리지 않게 이름 짓기

배열은 복수형으로 작성하는 것이 좋다.

```jsx
const projects = [...];

<ProjectInfo projects={projects} />
```

자식 컴포넌트도 같은 이름으로 받는다.

```jsx
function ProjectInfo({ projects }) {
  return projects.map((project) => (
    <div key={project.id}>
      <h2>{project.name}</h2>
      <p>상태: {project.status}</p>
      <p>담당자: {project.manager}</p>
    </div>
  ));
}
```

- `projects`: 프로젝트 배열 전체
- `project`: 배열 안의 프로젝트 한 건

---

## 핵심 정리

- 부모는 JSX 속성으로 데이터를 전달한다.
- 자식은 전달받은 값을 `props` 객체로 받는다.
- `function Component(props)`는 `props` 전체를 받는다.
- `function Component({ projects })`는 `props.projects`만 바로 꺼내 받는다.
- `map()`은 배열에서만 사용할 수 있다.
- 배열을 렌더링할 때는 각 요소에 고유한 `key`를 지정한다.

## 한 줄 요약

```jsx
function ProjectInfo(props) {
  props.projects.map(...)
}
```

위 코드를 구조 분해로 짧게 쓴 것이 아래 코드다.

```jsx
function ProjectInfo({ projects }) {
  projects.map(...)
}
```