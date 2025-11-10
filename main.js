"use strict";
const postsUl = document.getElementById("posts");
const countEl = document.getElementById("count");
//const countEl = document.querySelector("#count") as HTMLElement;
const statusEl = document.querySelector("#status");
const btnLoad = document.getElementById("btn-load");
const form = document.getElementById("create-form");
const inputTitle = document.querySelector("#title");
const inputBody = document.querySelector("#body");
const createStatusEl = document.querySelector("#create-status");
const fetchData = async (url) => {
    //<T>泛型，因为不确定类型
    const res = await fetch(url);
    if (!res.ok)
        throw new Error(`http ${res.status}`);
    return res.json();
};
const postData = async (url, data) => {
    //返回PROMISE
    const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok)
        throw new Error(`http ${res.status}`);
    return res.json();
};
form.addEventListener("submit", async (e) => {
    e.preventDefault(); //阻止自动跳转
    const title = inputTitle.value.trim();
    const body = inputBody.value.trim();
    if (!title || !body)
        return;
    const newItem = { title, body }; //创建一个新的帖子对象，
    postState = [newItem, ...postState]; //并把它添加到帖子列表的最前面，同时保持数组不可变（React 推荐写法）。
    //postState = [...postState, newItem];//新帖对象在数组最后面
    renderPosts(postState);
    createStatusEl.textContent = "Submitting...";
    try {
        const created = await postData("https://jsonplaceholder.typicode.com/posts", newItem);
        console.log("created:", created);
        //console.log("postState:", postState);
        //postState = postState.map((p) => (p === newItem ? created : p));
        renderPosts(postState);
        createStatusEl.textContent = "submit successfully";
        createStatusEl.className = "status ok";
        form.reset();
    }
    catch (error) {
        postState = postState.filter((p) => p !== newItem);
        createStatusEl.textContent = "Submit Failed";
        createStatusEl.className = "status error";
    }
});
const renderPosts = (posts) => {
    console.log("posts", posts);
    countEl.textContent = String(posts.length);
    postsUl.innerHTML = posts
        .map((p) => {
        var _a;
        return `
      <li>
        <b>${p.title}</b> (#${(_a = p.id) !== null && _a !== void 0 ? _a : "new"})<br/>
        ${p.body}<br/><br/>
      </li>
      `;
    })
        .join("");
    console.log("length only:", String(posts.length));
    //countEl.textContent = "333"; //String(posts.length);
    //countEl.innerHTML = String(posts.length);
};
let postState = []; //拿到的array,每个节点是Post类型
btnLoad.addEventListener("click", async () => {
    //countEl.textContent = "9999";
    statusEl.textContent = "Loading...";
    statusEl.className = "status";
    try {
        const all = await fetchData(//fetch array
        "https://jsonplaceholder.typicode.com/posts");
        postState = all.slice(0, 5); //只拿前5条
        renderPosts(postState);
        statusEl.textContent = "Posts loaded successfully.";
        statusEl.className = "status ok";
    }
    catch (error) {
        statusEl.textContent = `Error: ${error.message}`;
        statusEl.className = "status error";
    }
});
