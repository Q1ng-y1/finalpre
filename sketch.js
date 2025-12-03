let fireworks = [];

function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(0,0,50,50);
  
  //产生烟花，只要还有烟花就继续进行删除已经放了的烟花
  for (let i = fireworks.length - 1; i >= 0; i--) {
    fireworks[i].display();
    fireworks[i].show();

    if (fireworks[i].finished) {
      fireworks.splice(i, 1);
    }
  }

  //燃放新的烟花的频率，这个越大越多但是太多了有点丑
  if (random() < 0.02) {
    fireworks.push(new Firework());
  }
}

class Firework {
  constructor() {

    this.x = random(width);
    this.y = height;
    this.HeightY = random(height/2); 

    this.r = random(200, 255);
    this.g = random(100, 255);
    this.b = random(110, 255);

    this.exploded = false;
    this.Fireparticles = [];
    this.finished = false;
  }

  display() {
    if (!this.exploded) {//未燃放的要放就继续往上飞，飞到指定地点
      this.y -= 5;

      if (this.y <= this.HeightY) {
        this.exploded = true;//要确认要放
        this.explode();
      }
    }

    if (this.exploded) {
      for (let p of this.Fireparticles) {
        p.display();//粒子效果展示中
      }

      if (this.Fireparticles.every(p => p.alpha <= 0)) {
        this.finished = true;
      }
    }
  }

  //如果还没有燃放烟花就继续显示烟花，然后显示爆炸的粒子效果
  show() {
    if (!this.exploded) {
      noStroke();
      fill(this.r, this.g, this.b);
      circle(this.x, this.y, 6);
    }

    if (this.exploded) {
      for (let p of this.Fireparticles) {
        p.show();//粒子效果显示中
      }
    }
  }

  explode() {
    for (let i = 0; i < 150; i++) {
      this.Fireparticles.push(new Fireparticles(this.x, this.y, this.r, this.g, this.b));
    }
  }
}

//粒子class
class Fireparticles {
  constructor(x, y, r, g, b) {
    
    this.x = x;
    this.y = y;
    this.velocityx = random(-3, 3);
    this.velocityy = random(-3, 3);

    this.r = r;
    this.g = g;
    this.b = b;
    this.alpha = 255; 
  }

  display() {
    this.x += this.velocityx;
    this.y += this.velocityy;
    this.alpha -= 3;
  }

  show() {
    noStroke();
    fill(this.r, this.g, this.b, this.alpha);
    circle(this.x, this.y, 6);
  }
}
