class TrieNode {
    constructor() {
        this.children = new Map()
        this.isEnd = false
    }
}

class WordDictionary {
    constructor() {
        this.root = new TrieNode()
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let currentNode = this.root
        for (const char of word) {
            if (!currentNode.children.has(char)) {
                currentNode.children.set(char, new TrieNode())
            }
            currentNode = currentNode.children.get(char)
        }
        currentNode.isEnd = true
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let currentNode = this.root
        return this.#dfs(0, currentNode, word)
    }

    #dfs(index, node, word) {
        if (index === word.length) {
            return node.isEnd
        }

        const char = word[index]
        if (char === '.') {
            for (const childNode of node.children.values()) {
                if (this.#dfs(index + 1, childNode, word)) {
                    return true 
                }
            }
            return false 
        }

        if (!node.children.has(char)) {
            return false 
        }
        return this.#dfs(index + 1, node.children.get(char), word)
    }
}

