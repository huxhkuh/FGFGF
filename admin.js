diff --git a/admin.js b/admin.js
new file mode 100644
index 0000000000000000000000000000000000000000..d62f65710b5a2328dfa1003295b665fa4f9bf4c4
--- /dev/null
+++ b/admin.js
@@ -0,0 +1,60 @@
+const STORAGE_KEY = 'fino-posts';
+
+const form = document.getElementById('post-form');
+const preview = document.getElementById('preview');
+const resetButton = document.getElementById('reset-posts');
+
+const readFileAsDataUrl = (file) =>
+  new Promise((resolve, reject) => {
+    const reader = new FileReader();
+    reader.onload = () => resolve(reader.result);
+    reader.onerror = () => reject(new Error('Failed to read file'));
+    reader.readAsDataURL(file);
+  });
+
+const loadPosts = () => {
+  const stored = localStorage.getItem(STORAGE_KEY);
+  return stored ? JSON.parse(stored) : [];
+};
+
+const savePosts = (posts) => {
+  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
+};
+
+const renderPreview = (post) => {
+  preview.innerHTML = `
+    ${post.image ? `<img src="${post.image}" alt="${post.title}" />` : ''}
+    <span class="tag">${post.category}</span>
+    <h3>${post.title}</h3>
+    <p class="muted">${post.excerpt}</p>
+    <div class="post-body">${post.content || ''}</div>
+  `;
+};
+
+form.addEventListener('submit', async (event) => {
+  event.preventDefault();
+
+  const formData = new FormData(form);
+  const imageFile = formData.get('image');
+  const image = imageFile && imageFile.size > 0 ? await readFileAsDataUrl(imageFile) : '';
+
+  const post = {
+    id: `post-${Date.now()}`,
+    title: formData.get('title'),
+    excerpt: formData.get('excerpt'),
+    category: formData.get('category'),
+    image,
+    content: formData.get('content'),
+  };
+
+  const posts = loadPosts();
+  posts.unshift(post);
+  savePosts(posts);
+  renderPreview(post);
+  form.reset();
+});
+
+resetButton.addEventListener('click', () => {
+  localStorage.removeItem(STORAGE_KEY);
+  preview.innerHTML = '<p>התוכן אופס. חזור לבלוג כדי לראות את מצב ברירת המחדל.</p>';
+});
