
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=Playfair+Display:wght@400;500&display=swap');

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: #eeeae2;
  color: #514638;
  font-family: 'DM Sans', sans-serif;
}

/* Navigation */

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 7%;
  border-bottom: 1px solid #d8d0c4;
}

header h2 {
  font-family: 'Playfair Display', serif;
  letter-spacing: 3px;
}

nav a {
  color: #514638;
  text-decoration: none;
  margin-left: 25px;
  font-size: 13px;
}

/* Introduction */

.intro {
  text-align: center;
  padding: 90px 20px 80px;
}

.subtitle {
  font-size: 11px;
  letter-spacing: 3px;
  color: #968675;
}

.intro h1 {
  font-family: 'Playfair Display', serif;
  font-size: 48px;
  font-weight: normal;
  margin: 20px 0;
}

.intro p:last-child {
  color: #897e70;
  font-size: 14px;
}

/* Collection */

.collection {
  padding: 60px 10%;
  background: #e5dfd4;
}

.section-title {
  text-align: center;
  margin-bottom: 60px;
}

.section-title h2,
.add-memory h2 {
  font-family: 'Playfair Display', serif;
  font-weight: normal;
  font-size: 32px;
}

.section-title p {
  color: #897e70;
}

/* Individual memories */

.memory {
  display: flex;
  align-items: center;
  gap: 60px;
  margin: 0 auto 100px;
  max-width: 1000px;
}

.memory:last-child {
  margin-bottom: 20px;
}

.memory img {
  width: 55%;
  height: 360px;
  object-fit: cover;
}

.memory-info {
  flex: 1;
}

.memory-info h2 {
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  font-weight: normal;
}

.number {
  font-size: 10px;
  letter-spacing: 2px;
  color: #968675;
}

.location {
  color: #968675;
  font-size: 12px;
}

.story {
  line-height: 1.9;
  font-size: 14px;
  color: #74695d;
}

/* Alternate layout */

.memory.reverse {
  flex-direction: row-reverse;
}

/* Add memory section */

.add-memory {
  max-width: 600px;
  margin: 90px auto;
  padding: 35px;
  background: #f8f5ef;
}

.add-memory h2 {
  margin-bottom: 5px;
}

.add-memory p {
  color: #897e70;
  font-size: 14px;
}

label {
  display: block;
  margin-top: 22px;
  margin-bottom: 8px;
  font-size: 13px;
}

input, textarea {
  width: 100%;
  padding: 13px;
  border: 1px solid #d8d0c4;
  background: #fffefa;
  font-family: inherit;
  color: #514638;
}

textarea {
  height: 120px;
  resize: vertical;
}

button {
  margin-top: 20px;
  padding: 14px 22px;
  border: none;
  background: #756650;
  color: white;
  cursor: pointer;
  font-family: inherit;
}

button:hover {
  background: #514638;
}

/* Footer */

footer {
  text-align: center;
  padding: 30px;
  font-size: 12px;
  color: #897e70;
}

/* Mobile layout */

@media (max-width: 700px) {

  header {
    padding: 15px;
  }

  nav a {
    margin-left: 8px;
    font-size: 11px;
  }

  .intro h1 {
    font-size: 34px;
  }

  .memory,
  .memory.reverse {
    flex-direction: column;
    gap: 20px;
    margin-bottom: 65px;
  }

  .memory img {
    width: 100%;
    height: 280px;
  }

  .collection {
    padding: 45px 7%;
  }

  .add-memory {
    margin: 50px 20px;
    padding: 25px;
  }
}

