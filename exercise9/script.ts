import * as readline from 'readline';

// Custom Errors
class NegativeAmountError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'NegativeAmountError';
    }
}

class InsufficientFundsError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'InsufficientFundsError';
    }
}

// Bank Account
class BankAccount {
    private _balance: number;
    public readonly owner: string;

    constructor(owner: string, initialBalance: number) {
        this.owner = owner;
        this._balance = initialBalance;
    }

    get balance(): number {
        return this._balance;
    }

    deposit(amount: number): void {
        if (amount <= 0) throw new NegativeAmountError("Amount must be positive");
        this._balance += amount;
    }

    withdraw(amount: number): void {
        if (amount <= 0) throw new NegativeAmountError("Amount must be positive");
        if (amount > this._balance) throw new InsufficientFundsError("Not enough money");
        this._balance -= amount;
    }
}

// Readline setup
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ask(question: string): Promise<string> {
    return new Promise(resolve => rl.question(question, resolve));
}

// Create account
async function createAccount(): Promise<BankAccount> {
    while (true) {
        try {
            const owner = await ask("Owner name: ");
            const balanceStr = await ask("Initial balance: ");
            const balance = parseFloat(balanceStr);
            
            if (isNaN(balance)) throw new Error("Invalid number");
            
            const account = new BankAccount(owner, balance);
            console.log(`Account created. Balance: $${account.balance.toFixed(2)}`);
            return account;
        } catch (error) {
            console.log((error as Error).message);
        } finally {
            console.log("---");
        }
    }
}

// Main menu
async function main() {
    const account = await createAccount();
    
    while (true) {
        console.log("\n1. Deposit\n2. Withdraw\n3. Balance\n4. Exit");
        const choice = await ask("Choice: ");
        
        try {
            if (choice === "1") {
                const amt = parseFloat(await ask("Amount: "));
                if (isNaN(amt)) throw new Error("Invalid input");
                account.deposit(amt);
                console.log(`Balance: $${account.balance.toFixed(2)}`);
            } else if (choice === "2") {
                const amt = parseFloat(await ask("Amount: "));
                if (isNaN(amt)) throw new Error("Invalid input");
                account.withdraw(amt);
                console.log(`Balance: $${account.balance.toFixed(2)}`);
            } else if (choice === "3") {
                console.log(`Balance: $${account.balance.toFixed(2)}`);
            } else if (choice === "4") {
                break;
            }
        } catch (error) {
            if (error instanceof NegativeAmountError || error instanceof InsufficientFundsError) {
                console.log(`Error: ${error.message}`);
            } else {
                console.log((error as Error).message);
            }
        } finally {
            console.log("---");
        }
    }
    
    rl.close();
}

main();