let currentUser = "";
let posts = [];

function setUser() {
  const name = document.getElementById("username").value;
  if (!name) {
    alert("Enter your name");
    return;
  }
  currentUser = name;
  alert(`Welcome ${currentUser}`);
}

function createPost() {
  if (!currentUser) {
    alert("Create profile first");
    return;
  }

  const text = document.getElementById("postText").value;
  if (!text) return;

  posts.unshift({
    user: currentUser,
    text,
    likes: 0,
    comments: []
  });

  document.getElementById("postText").value = "";
  renderFeed();
}

function likePost(index) {
  posts[index].likes++;
  renderFeed();
}

function addComment(index) {
  const comment = prompt("Enter comment");
  if (comment) {
    posts[index].comments.push(comment);
    renderFeed();
  }
}

function renderFeed() {
  const feed = document.getElementById("feed");
  feed.innerHTML = "";

  posts.forEach((post, index) => {
    const div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
      <h4>${post.user}</h4>
      <p>${post.text}</p>
      <button onclick="likePost(${index})">❤️ ${post.likes}</button>
      <button onclick="addComment(${index})">💬 Comment</button>
      <div>
        ${post.comments.map(c => `<p>• ${c}</p>`).join("")}
      </div>
    `;

    feed.appendChild(div);
  });
}
