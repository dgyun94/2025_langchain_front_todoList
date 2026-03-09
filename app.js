// localStrange
const STORAGE_KEY = "todoListData";

// 할일 목록을 담을 배열
// 자바스크립트 배열 : 모든 데이터 타입을 다 담을 수 있다
// 크기가 가변적이다.
let todoList = [];

// 웹 문서가 로딩 되면
$(document).ready(function () {
  // 1. localStroage에 저장된 데이터 불러오기
  // 개발자 도구 > Application > Storage > local storage
  // 출력과 로딩을 따로 만드는 이유 : 출력과 로딩 함수를 따로 만들어야 각각을 재사용할 수 있어서
  loadTodos();

  // 로딩된 할일 목록을 화면에 출력
  renderTodos();

  // range 값 초기 숫자 표시
  // val() 함수에 매개변수가 없으면 값을 얻고, 매개변수가 있으면 값을 출력한다.
  $("#priorityValue").html($("#priorityRange").val());
  $("#importanceValue").html($("#importanceRange").val());

  // 우선순위 값 변경시 숫자 반영
  $("#priorityRange").change(function () {
    $("#priorityValue").html($("#priorityRange").val());
  });

  // 중요도 값 변경시 숫자 반영
  $("#importanceRange").change(function () {
    $("#importanceValue").html($("#importanceRange").val());
  });

  $("#addTodoBtn").click(function () {
    addTodo();
  });

  // 엔터키 입력으로 할일 추가
  $("#todoText").keydown(function (e) {
    if (e.keyCode == 13) {
      // 13 = Enter
      addTodo();
    }
  });
});

function loadTodos() {}

function renderTodos() {}

function addTodo() {
  alert("!");
}
