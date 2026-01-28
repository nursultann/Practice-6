 // ===== Пользователь =====
  class User {
    #name;

    constructor(name) {
      this.#name = name;
    }

    getName() {
      return this.#name;
    }
  }

  // ===== Студент =====
  class Student extends User {
    #status = "не сдано";

    submit() {
      if (this.#status !== "не сдано") {
        return "Задание уже отправлено";
      }
      this.#status = "на проверке";
      return "Задание отправлено";
    }

    _accept() {
      this.#status = "принято";
    }

    _reject() {
      this.#status = "отклонено";
    }

    getStatus() {
      return this.#status;
    }
  }

  // ===== Преподаватель =====
  class Teacher extends User {
    accept(student) {
      student._accept();
      return "Задание принято";
    }

    reject(student) {
      student._reject();
      return "Задание отклонено";
    }
  }

  // ===== Система =====
  class TaskSystem {
    #teacher;
    #student;
    #log = [];

    constructor(teacher, student) {
      this.#teacher = teacher;
      this.#student = student;
    }

    #addLog(text) {
      const time = new Date().toLocaleTimeString();
      this.#log.push(`[${time}] ${text}`);
    }

    studentSubmit(user) {
      if (user !== this.#student) {
        this.#addLog("Попытка несанкционированной сдачи");
        return "Доступ запрещён";
      }
      const res = this.#student.submit();
      this.#addLog(`Студент: ${res}`);
      return res;
    }

    teacherAccept(user) {
      if (user !== this.#teacher) {
        this.#addLog("Попытка принятия не преподавателем");
        return "Только преподаватель";
      }
      const res = this.#teacher.accept(this.#student);
      this.#addLog(`Преподаватель: ${res}`);
      return res;
    }

    teacherReject(user) {
      if (user !== this.#teacher) {
        this.#addLog("Попытка отклонения не преподавателем");
        return "Только преподаватель";
      }
      const res = this.#teacher.reject(this.#student);
      this.#addLog(`Преподаватель: ${res}`);
      return res;
    }

    getStatus() {
      return this.#student.getStatus();
    }

    getLog(user) {
      if (user !== this.#teacher) return "Доступ к логу запрещён";
      return this.#log.join(" | ");
    }
  }

  // ===== Объекты =====
  const teacher = new Teacher("Преподаватель");
  const student = new Student("Студент");
  const system = new TaskSystem(teacher, student);

  function studentSubmit() {
    document.getElementById("out").textContent =
      system.studentSubmit(student);
  }

  function teacherAccept() {
    document.getElementById("out").textContent =
      system.teacherAccept(teacher);
  }

  function teacherReject() {
    document.getElementById("out").textContent =
      system.teacherReject(teacher);
  }

  function showStatus() {
    document.getElementById("out").textContent =
      "Статус: " + system.getStatus();
  }

  function showLog() {
    document.getElementById("out").textContent =
      system.getLog(teacher);
  }