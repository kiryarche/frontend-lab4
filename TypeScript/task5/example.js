"use strict";
class BinaryTreeNode {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
class BinaryTree {
    constructor() {
        this.root = null;
    }
    insert(value) {
        this.root = this.insertNode(this.root, value);
    }
    insertNode(node, value) {
        if (node === null) {
            return new BinaryTreeNode(value);
        }
        if (value < node.value) {
            node.left = this.insertNode(node.left, value);
        }
        else if (value > node.value) {
            node.right = this.insertNode(node.right, value);
        }
        return node;
    }
    search(value) {
        return this.searchNode(this.root, value);
    }
    searchNode(node, value) {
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
    delete(value) {
        this.root = this.deleteNode(this.root, value);
    }
    deleteNode(node, value) {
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
        const minValue = this.findMinValue(node.right);
        node.value = minValue;
        node.right = this.deleteNode(node.right, minValue);
        return node;
    }
    findMinValue(node) {
        let current = node;
        while (current.left !== null) {
            current = current.left;
        }
        return current.value;
    }
    update(oldValue, newValue) {
        if (!this.search(oldValue)) {
            return false;
        }
        this.delete(oldValue);
        this.insert(newValue);
        return true;
    }
    getHeight() {
        return this.getNodeHeight(this.root);
    }
    getNodeHeight(node) {
        if (node === null) {
            return 0;
        }
        const leftHeight = this.getNodeHeight(node.left);
        const rightHeight = this.getNodeHeight(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }
    print() {
        const values = [];
        this.inOrderTraversal(this.root, values);
        console.log(values);
    }
    inOrderTraversal(node, values) {
        if (node === null) {
            return;
        }
        this.inOrderTraversal(node.left, values);
        values.push(node.value);
        this.inOrderTraversal(node.right, values);
    }
}
const tree = new BinaryTree();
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
