// Furniture Model
class Furniture {
    constructor(id, name, categoryId, price, description, inStock = true, createdAt = new Date()) {
        this.id = id;
        this.name = name;
        this.categoryId = categoryId;
        this.price = price;
        this.description = description;
        this.inStock = inStock;
        this.createdAt = createdAt;
    }

    // Validation method
    validate() {
        if (!this.name) {
            throw new Error('Furniture name is required');
        }
        
        if (!this.categoryId) {
            throw new Error('Category ID is required');
        }
        
        if (!this.price || this.price <= 0) {
            throw new Error('Price must be a positive number');
        }
        
        return true;
    }

    // Convert to plain object for database operations
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            categoryId: this.categoryId,
            price: this.price,
            description: this.description,
            inStock: this.inStock,
            createdAt: this.createdAt
        };
    }
}

module.exports = Furniture;