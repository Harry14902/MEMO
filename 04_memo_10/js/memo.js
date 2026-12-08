"use strict";

let currentAudio = null;

let error_sound = new Audio("./sound/error.mp3");
let success_sound = new Audio("./sound/success.mp3");
let confirm_sound = new Audio("./sound/confirm.mp3");

function soundControl(w_sound) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  w_sound.play();
  currentAudio = w_sound;
}

document.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
      selectTable();
    }
  },
  false,
);

function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener("click", function (e) {
    e.preventDefault();
    const key = document.getElementById("textKey").value;
    const value = document.getElementById("textMemo").value;

    
    if (key == "" || value == "") {
      soundControl(error_sound);
      Swal.fire({
        title: "Memo app",
        html: "Key, Memoはいずれも必須です",
        type: "error",
        allowOutsideClick: false,
      });
      return;
    } else {
      let w_msg =
        "LocalStorageに " +
        key +
        " " +
        value +
        "を保存します。\nよろしいですか？";
      soundControl(confirm_sound);
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          localStorage.setItem(key, value);
          viewStorage();
          let w_msg = "LocalStorageに" + key + " " + value + "を保存しました";
          soundControl(success_sound);
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    }
  });
}

// function delLocalStorage() {
//   const del = document.getElementById("del");
//   del.addEventListener("click", function (e) {
//     e.preventDefault();
//     const chkbox1 = document.getElementsByName("chkbox1");
//     const table1 = document.getElementById("table1");
//     const w_cnt = selectCheckBox("del");
//     if (w_cnt >= 1) {
//       Swal.fire({
//         title: "Memo app",
//         text:
//           "LocalStorageから選択されている" +
//           w_cnt +
//           "件を削除します。\nよろしいですか？",
//         type: "question",
//         showCancelButton: true,
//       }).then(function (result) {
//         if (result.value === true) {
//           for (let i = 0; i < chkbox1.length; i++) {
//             if (chkbox1[i].checked) {
//               localStorage.removeItem(table1.rows[i + 1].cells[1].textContent);
//             }
//           }
//           viewStorage();
//           Swal.fire({
//             title: "Memo app",
//             text: "LocalStorageから" + w_cnt + "件を削除しました",
//             type: "success",
//             allowOutsideClick: false,
//           });
//           document.getElementById("textKey").value = "";
//           document.getElementById("textMemo").value = "";
//         }
//       });
//     }
//   });
// }

function delLocalStorage() {
  const del = document.getElementById("del");
  const table1 = document.getElementById("table1");

  del.addEventListener("click", function (e) {
    e.preventDefault();
    const chkbox1 = document.getElementsByName("chkbox1");
    const w_cnt = selectCheckBox("del");

    
    if (w_cnt >= 1) {
      soundControl(confirm_sound);
      Swal.fire({
        title: "Memo app",
        text:
          "LocalStorageから選択されている" +
          w_cnt +
          "件を削除します。\nよろしいですか？",
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          for (let i = 0; i < chkbox1.length; i++) {
            if (chkbox1[i].checked) {
              localStorage.removeItem(table1.rows[i + 1].cells[1].textContent);
            }
          }

          viewStorage();

          soundControl(success_sound);
          Swal.fire({
            title: "Memo app",
            text: "LocalStorageから" + w_cnt + "件を削除しました",
            type: "success",
            allowOutsideClick: false,
          });

          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    }
  });

  table1.addEventListener("click", function (e) {
    if (!e.target.classList.contains("trash")) {
      return;
    }

    e.preventDefault();

    const row = e.target.closest("tr");
    const key = row.cells[1].textContent;
    const value = row.cells[2].textContent;

    soundControl(confirm_sound);
    Swal.fire({
      title: "Memo app",
      text:
        "LocalStorageから「" +
        key +
        " " +
        value +
        "」を削除します。\nよろしいですか？",
      type: "question",
      showCancelButton: true,
    }).then(function (result) {
      if (result.value === true) {
        localStorage.removeItem(key);
        viewStorage();

        soundControl(success_sound);
        Swal.fire({
          title: "Memo app",
          text: "LocalStorageから「" + key + " " + value + "」を削除しました",
          type: "success",
          allowOutsideClick: false,
        });

        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";
      }
    });
  });
}

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener("click", function (e) {
    e.preventDefault();

    soundControl(confirm_sound);
    Swal.fire({
      title: "Memo app",
      text: "LocalStorageのデータを全て削除(all clear)します。\nよろしいですか？",
      type: "question",
      showCancelButton: true,
    }).then(function (result) {
      if (result.value === true) {
        localStorage.clear();
        soundControl(success_sound);
        viewStorage();
        Swal.fire({
          title: "Memo app",
          text: "LocalStorageのデータを全て削除しました.",
          type: "success",
          allowOutsideClick: false,
        });
        document.getElementById("textKey").value = "";
        document.getElementById("textMemo").value = "";
      }
    });
  });
}

function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false,
  );
}

function selectTable() {
  const select = document.getElementById("select");

  select.addEventListener("click", function (e) {
    e.preventDefault();
    selectCheckBox("select");
  });
}

function selectCheckBox(mode) {
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";
  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].textContent;
        w_textMemo = table1.rows[i + 1].cells[2].textContent;
      }
      w_cnt++;
    }
  }
  if (mode === "select") {
    if (w_cnt === 1) {
      document.getElementById("textKey").value = w_textKey;
      document.getElementById("textMemo").value = w_textMemo;
    } else {
      soundControl(error_sound);
      Swal.fire({
        title: "Memo app",
        text: "1つ選択してください",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
  if (mode === "del" && w_cnt === 0) {
    soundControl(error_sound);
    Swal.fire({
      title: "Memo app",
      text: "1つ以上選択してください",
      type: "error",
      allowOutsideClick: false,
    });
  }
  return w_cnt;
}

// function selectCheckBox(mode) {
//   // let w_sel = "0";
//   let w_cnt = 0;
//   const chkbox1 = document.getElementsByName("chkbox1");
//   const table1 = document.getElementById("table1");
//   let w_textKey = "";
//   let w_textMemo = "";

//   for (let i = 0; i < chkbox1.length; i++) {
//     if (chkbox1[i].checked) {
//       if (w_cnt == 0) {
//         w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
//         w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
//       }
//       w_cnt++;
//     }
//   }

//   document.getElementById("textKey").value = w_textKey;
//   document.getElementById("textMemo").value = w_textMemo;

//   if (mode === "select") {
//     if (w_cnt === 1) {
//       return w_cnt;
//     } else {
//       window.alert("1つ選択してください");
//     }
//   }

//   if (mode === "del") {
//     if (w_cnt >= 1) {
//       return w_cnt;
//     } else {
//       window.alert("1つ以上選択してください");
//     }
//   }
// }

function viewStorage() {
  const list = document.getElementById("list");

  while (list.rows[0]) list.deleteRow(0);

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");

    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = '<img src="./img/trash_icon.png" class="trash">';
  }

  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}
