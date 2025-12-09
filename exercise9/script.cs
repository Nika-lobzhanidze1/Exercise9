using System;

// Custom Exceptions
public class NegativeAmountException : Exception
{
    public NegativeAmountException(string message) : base(message) { }
}

public class InsufficientFundsException : Exception
{
    public InsufficientFundsException(string message) : base(message) { }
}

// Bank Account
public class BankAccount
{
    public string Owner { get; }
    public decimal Balance { get; private set; }

    public BankAccount(string owner, decimal initialBalance)
    {
        Owner = owner;
        Balance = initialBalance;
    }

    public void Deposit(decimal amount)
    {
        if (amount <= 0)
            throw new NegativeAmountException("Amount must be positive");
        Balance += amount;
    }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0)
            throw new NegativeAmountException("Amount must be positive");
        if (amount > Balance)
            throw new InsufficientFundsException("Not enough money");
        Balance -= amount;
    }
}

class Program
{
    static void Main()
    {
        BankAccount account = null;

        // Create account
        while (account == null)
        {
            try
            {
                Console.Write("Owner name: ");
                string owner = Console.ReadLine();

                Console.Write("Initial balance: ");
                decimal balance = decimal.Parse(Console.ReadLine());

                account = new BankAccount(owner, balance);
                Console.WriteLine($"Account created. Balance: {account.Balance:C}");
            }
            catch (FormatException)
            {
                Console.WriteLine("Invalid number");
            }
            finally
            {
                Console.WriteLine("---");
            }
        }

        // Menu loop
        while (true)
        {
            Console.WriteLine("\n1. Deposit\n2. Withdraw\n3. Balance\n4. Exit");
            Console.Write("Choice: ");
            string choice = Console.ReadLine();

            try
            {
                if (choice == "1")
                {
                    Console.Write("Amount: ");
                    decimal amt = decimal.Parse(Console.ReadLine());
                    account.Deposit(amt);
                    Console.WriteLine($"New balance: {account.Balance:C}");
                }
                else if (choice == "2")
                {
                    Console.Write("Amount: ");
                    decimal amt = decimal.Parse(Console.ReadLine());
                    account.Withdraw(amt);
                    Console.WriteLine($"New balance: {account.Balance:C}");
                }
                else if (choice == "3")
                {
                    Console.WriteLine($"Balance: {account.Balance:C}");
                }
                else if (choice == "4")
                {
                    break;
                }
            }
            catch (FormatException)
            {
                Console.WriteLine("Invalid input");
            }
            catch (NegativeAmountException ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
            }
            catch (InsufficientFundsException ex)
            {
                Console.WriteLine($"Error: {ex.Message}");
            }
        }
    }
}