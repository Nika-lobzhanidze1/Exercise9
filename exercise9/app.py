# Custom Exceptions
class NegativeAmountError(Exception):
    pass

class InsufficientFundsError(Exception):
    pass

# Bank Account
class BankAccount:
    def __init__(self, owner, initial_balance):
        self.owner = owner
        self._balance = initial_balance
    
    @property
    def balance(self):
        return self._balance
    
    def deposit(self, amount):
        if amount <= 0:
            raise NegativeAmountError("Amount must be positive")
        self._balance += amount
    
    def withdraw(self, amount):
        if amount <= 0:
            raise NegativeAmountError("Amount must be positive")
        if amount > self._balance:
            raise InsufficientFundsError("Not enough money")
        self._balance -= amount

# Create account
def create_account():
    while True:
        try:
            owner = input("Owner name: ")
            balance = float(input("Initial balance: "))
            account = BankAccount(owner, balance)
        except ValueError:
            print("Invalid number")
        else:
            print(f"Account created. Balance: ${account.balance:.2f}")
            return account
        finally:
            print("---")

# Main
def main():
    account = create_account()
    
    while True:
        print("\n1. Deposit\n2. Withdraw\n3. Balance\n4. Exit")
        choice = input("Choice: ")
        
        try:
            if choice == "1":
                amt = float(input("Amount: "))
                account.deposit(amt)
            elif choice == "2":
                amt = float(input("Amount: "))
                account.withdraw(amt)
            elif choice == "3":
                pass  # Just show balance
            elif choice == "4":
                break
            else:
                print("Invalid choice")
                continue
        except ValueError:
            print("Invalid input")
        except NegativeAmountError as e:
            print(f"Error: {e}")
        except InsufficientFundsError as e:
            print(f"Error: {e}")
        else:
            if choice in ["1", "2", "3"]:
                print(f"Balance: ${account.balance:.2f}")
        finally:
            print("---")

if __name__ == "__main__":
    main()