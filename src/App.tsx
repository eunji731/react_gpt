const project = [
  {
    id: 1,
    name: "A 프로젝트",
    status: "진행 중",
    manager: "김개미",
  },
  {
    id: 2,
    name: "B 프로젝트",
    status: "완료",
    manager: "박두더지",
  },
  {
    id: 3,
    name: "C 프로젝트",
    status: "보류",
    manager: "최고래",
  }
];

function App() {

  function ProjectInfo({ project }) {
    return (
      <div>
        {project.map((p) => {
          return (
            <div>
              <h2>{p.name}</h2>
              <p>상태: {p.status}</p>
              <p>담당자: {p.manager}</p>
            </div>
          )
        })}
      </div>
    )
  }

  return (

    <main>
      <h1>프로젝트 관리</h1>
      <p>전체 프로젝트: {project.length}건</p>
      <ProjectInfo project={project} />
    </main>
  );
}

export default App;