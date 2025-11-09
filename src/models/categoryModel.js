// Category Model
class Category {
    constructor(id, name, description, createdAt = new Date()) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.createdAt = createdAt;
    }

    // Validation method
    validate() {
        if (!this.name) {
            throw new Error('Category name is required');
        }
        
        if (this.name.length < 2) {
            throw new Error('Category name must be at least 2 characters long');
        }
        
        return true;
    }

    // Convert to plain object for database operations
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            description: this.description,
            createdAt: this.createdAt
        };
    }
}

module.exports = Category;