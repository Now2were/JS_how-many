let expenses = [];
let nextId = 1;

function validateInput(title, amount, category) {
    if (!title || typeof title !== 'string' || title.trim() === '') {
        console.log('Ошибка: Название расхода не может быть пустым');
        return false;
    }
    
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
        console.log('Ошибка: Сумма должна быть положительным числом');
        return false;
    }
    
    if (!category || typeof category !== 'string' || category.trim() === '') {
        console.log('Ошибка: Категория не может быть пустой');
        return false;
    }
    
    return true;
}

function addExpense(title, amount, category) {
    if (!validateInput(title, amount, category)) {
        return null;
    }
    
    const expense = {
        id: nextId++,
        title: title.trim(),
        amount: Number(amount),
        category: category.trim()
    };
    
    expenses.push(expense);
    console.log(`✅ Расход "${title}" на сумму ${amount} руб. добавлен в категорию "${category}"`);
    return expense;
}

function printAllExpenses() {
    if (expenses.length === 0) {
        console.log('📭 Список расходов пуст');
        return;
    }
    
    console.log('📋 ВСЕ РАСХОДЫ:');
    expenses.forEach(expense => {
        console.log(`ID: ${expense.id} | ${expense.title} | ${expense.amount} руб. | ${expense.category}`);
    });
    console.log(`Всего записей: ${expenses.length}\n`);
}

function getTotalAmount() {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    console.log(`💰 ОБЩАЯ СУММА РАСХОДОВ: ${total} руб.`);
    return total;
}

function getExpensesByCategory(category) {
    if (!category || typeof category !== 'string' || category.trim() === '') {
        console.log('Ошибка: Укажите категорию для фильтрации');
        return [];
    }
    
    const filteredExpenses = expenses.filter(expense => 
        expense.category.toLowerCase() === category.trim().toLowerCase()
    );
    
    const totalByCategory = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    console.log(`\n📊 РАСХОДЫ В КАТЕГОРИИ "${category}":`);
    if (filteredExpenses.length === 0) {
        console.log('Расходов в этой категории нет');
    } else {
        filteredExpenses.forEach(expense => {
            console.log(`- ${expense.title}: ${expense.amount} руб.`);
        });
        console.log(`ИТОГО по категории: ${totalByCategory} руб.\n`);
    }
    
    return filteredExpenses;
}

function findExpenseByTitle(searchString) {
    if (!searchString || typeof searchString !== 'string' || searchString.trim() === '') {
        console.log('Ошибка: Введите строку для поиска');
        return null;
    }
    
    const found = expenses.find(expense => 
        expense.title.toLowerCase().includes(searchString.toLowerCase())
    );
    
    if (found) {
        console.log(`🔍 Найден расход: ID ${found.id} | ${found.title} | ${found.amount} руб. | ${found.category}`);
        
        // Проверяем наличие prompt (для браузерной среды)
        if (typeof prompt !== 'undefined') {
            const additionalText = prompt('Введите дополнительный текст для названия (или оставьте пустым):');
            if (additionalText && additionalText.trim() !== '') {
                found.title = found.title + ' ' + additionalText.trim();
                console.log(`✏️ Название обновлено: "${found.title}"`);
            }
        }
    } else {
        console.log(`❌ Расход, содержащий "${searchString}", не найден`);
    }
    
    return found;
}

const expenseTracker = {
    // Используем глобальный массив expenses
    get expenses() {
        return expenses;
    },
    
    currentIndex: 0,
    
    next() {
        if (expenses.length === 0) {
            console.log('Нет расходов для навигации');
            return null;
        }
        this.currentIndex = (this.currentIndex + 1) % expenses.length;
        console.log(`Текущий расход: ${expenses[this.currentIndex].title}`);
        return expenses[this.currentIndex];
    },
    
    previous() {
        if (expenses.length === 0) {
            console.log('Нет расходов для навигации');
            return null;
        }
        this.currentIndex = (this.currentIndex - 1 + expenses.length) % expenses.length;
        console.log(`Текущий расход: ${expenses[this.currentIndex].title}`);
        return expenses[this.currentIndex];
    },
    
    current() {
        if (expenses.length === 0) {
            console.log('Нет расходов');
            return null;
        }
        return expenses[this.currentIndex];
    },
    
    addExpense(title, amount, category) {
        return addExpense(title, amount, category);
    },
    
    printAllExpenses() {
        printAllExpenses();
    },
    
    getTotalAmount() {
        return getTotalAmount();
    },
    
    getExpensesByCategory(category) {
        return getExpensesByCategory(category);
    },
    
    findExpenseByTitle(searchString) {
        return findExpenseByTitle(searchString);
    },
    
    deleteExpenseById(id) {
        const index = expenses.findIndex(expense => expense.id === id);
        
        if (index === -1) {
            console.log(`❌ Расход с ID ${id} не найден`);
            return false;
        }
        
        const deleted = expenses[index];
        expenses.splice(index, 1);
        
        if (this.currentIndex >= expenses.length) {
            this.currentIndex = Math.max(0, expenses.length - 1);
        }
        
        console.log(`🗑️ Расход "${deleted.title}" (ID: ${id}) удален`);
        return true;
    },
    
    getCategoryStatistics() {
        if (expenses.length === 0) {
            console.log('Нет данных для статистики');
            return {};
        }
        
        const stats = {};
        let totalSum = 0;
        
        expenses.forEach(expense => {
            if (!stats[expense.category]) {
                stats[expense.category] = {
                    count: 0,
                    total: 0,
                    expenses: []
                };
            }
            stats[expense.category].count++;
            stats[expense.category].total += expense.amount;
            stats[expense.category].expenses.push(expense);
            totalSum += expense.amount;
        });
        
        console.log('\n📈 СТАТИСТИКА ПО КАТЕГОРИЯМ:');
        
        Object.keys(stats).forEach(category => {
            const cat = stats[category];
            const percentage = ((cat.total / totalSum) * 100).toFixed(1);
            console.log(`\n📌 ${category}:`);
            console.log(`   Количество расходов: ${cat.count}`);
            console.log(`   Общая сумма: ${cat.total} руб.`);
            console.log(`   Доля от всех расходов: ${percentage}%`);
            console.log(`   Средний чек: ${(cat.total / cat.count).toFixed(2)} руб.`);
        });
        
        console.log(`\n💰 ВСЕГО РАСХОДОВ: ${totalSum} руб.`);
        
        return stats;
    }
};

expenseTracker.addExpense('Обед', 350, 'Еда');
expenseTracker.addExpense('Такси', 500, 'Транспорт');
expenseTracker.addExpense('Кофе', 150, 'Еда');
expenseTracker.printAllExpenses();
expenseTracker.getCategoryStatistics();