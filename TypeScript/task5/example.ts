class BinaryTreeNode {
    value: number;
    left: BinaryTreeNode | null;
    right: BinaryTreeNode | null;

    constructor(value: number) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinaryTree {
    private root: BinaryTreeNode | null;

    constructor() {
        this.root = null;
    }

    insert(value: number): void {
        this.root = this.insertNode(this.root, value);
    }

    private insertNode(node: BinaryTreeNode | null, value: number): BinaryTreeNode {
        if (node === null) {
            return new BinaryTreeNode(value);
        }

        if (value < node.value) {
            node.left = this.insertNode(node.left, value);
        } else if (value > node.value) {
            node.right = this.insertNode(node.right, value);
        }

        return node;
    }

    search(value: number): boolean {
        return this.searchNode(this.root, value);
    }

    private searchNode(node: BinaryTreeNode | null, value: number): boolean {
        if (node === null) {
            return false;
        }

        if (value === node.value) {
            return true;
        }

        if (value < node.value) {
            return this.searchNode(node.left, value);
        }

        return this.searchNode(node.right, value);
    }

    delete(value: number): void {
        this.root = this.deleteNode(this.root, value);
    }

    private deleteNode(node: BinaryTreeNode | null, value: number): BinaryTreeNode | null {
        if (node === null) {
            return null;
        }

        if (value < node.value) {
            node.left = this.deleteNode(node.left, value);
            return node;
        }

        if (value > node.value) {
            node.right = this.deleteNode(node.right, value);
            return node;
        }

        if (node.left === null && node.right === null) {
            return null;
        }

        if (node.left === null) {
            return node.right;
        }

        if (node.right === null) {
            return node.left;
        }

        const minValue: number = this.findMinValue(node.right);
        node.value = minValue;
        node.right = this.deleteNode(node.right, minValue);

        return node;
    }

    private findMinValue(node: BinaryTreeNode): number {
        let current: BinaryTreeNode = node;

        while (current.left !== null) {
            current = current.left;
        }

        return current.value;
    }

    update(oldValue: number, newValue: number): boolean {
        if (!this.search(oldValue)) {
            return false;
        }

        this.delete(oldValue);
        this.insert(newValue);

        return true;
    }

    getHeight(): number {
        return this.getNodeHeight(this.root);
    }

    private getNodeHeight(node: BinaryTreeNode | null): number {
        if (node === null) {
            return 0;
        }

        const leftHeight: number = this.getNodeHeight(node.left);
        const rightHeight: number = this.getNodeHeight(node.right);

        return Math.max(leftHeight, rightHeight) + 1;
    }

    print(): void {
        const values: number[] = [];
        this.inOrderTraversal(this.root, values);
        console.log(values);
    }

    private inOrderTraversal(node: BinaryTreeNode | null, values: number[]): void {
        if (node === null) {
            return;
        }

        this.inOrderTraversal(node.left, values);
        values.push(node.value);
        this.inOrderTraversal(node.right, values);
    }
}

const tree: BinaryTree = new BinaryTree();

tree.insert(10);
tree.insert(5);
tree.insert(15);
tree.insert(3);
tree.insert(7);
tree.insert(12);
tree.insert(18);

console.log("Tree:");
tree.print();

console.log("Search 7:", tree.search(7));
console.log("Search 100:", tree.search(100));

console.log("Height:", tree.getHeight());

tree.update(7, 8);
console.log("After update 7 to 8:");
tree.print();

tree.delete(15);
console.log("After delete 15:");
tree.print();

console.log("Height after delete:", tree.getHeight());