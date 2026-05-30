class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  size(): number {
    return this.items.length;
  }
}

class HanoiTower<T> {
  private source: Stack<T>;
  private target: Stack<T>;
  private auxiliary: Stack<T>;
  private sourceName: string;
  private targetName: string;
  private auxiliaryName: string;

  constructor(sourceName = "First", targetName = "Second", auxiliaryName = "Third") {
    this.source = new Stack<T>();
    this.target = new Stack<T>();
    this.auxiliary = new Stack<T>();
    this.sourceName = sourceName;
    this.targetName = targetName;
    this.auxiliaryName = auxiliaryName;
  }

  addDisks(disks: T[]): void {
    for (const disk of disks) {
      this.source.push(disk);
    }
  }

  solve(): void {
    const n = this.source.size();
    this.move(n, this.source, this.target, this.auxiliary, this.sourceName, this.targetName, this.auxiliaryName);
  }

  private move(
    n: number,
    source: Stack<T>,
    target: Stack<T>,
    auxiliary: Stack<T>,
    sourceName: string,
    targetName: string,
    auxiliaryName: string
  ): void {
    if (n === 1) {
      const disk = source.pop();
      if (disk !== undefined) {
        target.push(disk);
        console.log(`Переместить диск ${disk} с ${sourceName} на ${targetName}`);
      }
    } else {
      this.move(n - 1, source, auxiliary, target, sourceName, auxiliaryName, targetName);
      this.move(1, source, target, auxiliary, sourceName, targetName, auxiliaryName);
      this.move(n - 1, auxiliary, target, source, auxiliaryName, targetName, sourceName);
    }
  }
}