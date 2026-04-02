class User {
  constructor(name, age) {
    ((this.name = name), (this.age = age));
  }

  hello() {
    return `Meu nome é ${this.name} e eu tenho ${this.age} anos`;
  }
}

module.exports = User;
