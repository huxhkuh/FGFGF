diff --git a/script.js b/script.js
new file mode 100644
index 0000000000000000000000000000000000000000..ff58cd093ce36f8224eb1f7a8924b953ea6d6b30
--- /dev/null
+++ b/script.js
@@ -0,0 +1,65 @@
+const STORAGE_KEY = 'fino-posts';
+
+const samplePosts = [
+  {
+    id: 'sample-1',
+    title: 'איך לקרוא דוח רווח והפסד תוך 5 דקות',
+    excerpt: 'מדריך קצר להבנת נתוני שורה תחתונה, מרווחי רווח וטרנדים שנתיים.',
+    category: 'השקעות',
+    image:
+      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
+    content: `
+      <p>כאשר מסתכלים על דוח רווח והפסד חשוב לזהות את השינוי בין רבעונים.</p>
+      <table>
+        <thead>
+          <tr><th>רבעון</th><th>הכנסות</th><th>רווח נקי</th></tr>
+        </thead>
+        <tbody>
+          <tr><td>Q1</td><td>₪1.2M</td><td>₪240K</td></tr>
+          <tr><td>Q2</td><td>₪1.6M</td><td>₪310K</td></tr>
+        </tbody>
+      </table>
+    `,
+  },
+];
+
+const loadPosts = () => {
+  const stored = localStorage.getItem(STORAGE_KEY);
+  if (!stored) {
+    localStorage.setItem(STORAGE_KEY, JSON.stringify(samplePosts));
+    return samplePosts;
+  }
+  try {
+    return JSON.parse(stored);
+  } catch (error) {
+    console.error('Failed to parse posts', error);
+    return samplePosts;
+  }
+};
+
+const postGrid = document.getElementById('post-grid');
+
+const renderPosts = () => {
+  const posts = loadPosts();
+  postGrid.innerHTML = '';
+
+  posts.forEach((post) => {
+    const card = document.createElement('article');
+    card.className = 'post-card';
+    const imageMarkup = post.image
+      ? `<img src="${post.image}" alt="${post.title}" />`
+      : `<div class="post-image placeholder">ללא תמונת שער</div>`;
+    card.innerHTML = `
+      ${imageMarkup}
+      <div class="post-content">
+        <span class="tag">${post.category}</span>
+        <h3>${post.title}</h3>
+        <p class="muted">${post.excerpt}</p>
+        <div class="post-body">${post.content || ''}</div>
+      </div>
+    `;
+    postGrid.appendChild(card);
+  });
+};
+
+renderPosts();
