# Cash Counter

A cash calculator: count the physical coins and banknotes you hold, per currency, and see what they add up to. Web port of the CashLedgerPro iOS app.

## Language

### Money

**Currency**:
One of the supported national or regional currencies, identified by its ISO code.
_Avoid_: Money type

**Denomination**:
A face value of a coin or banknote within a **Currency**.
_Avoid_: Bill, note, coin (each excludes the other)

**Default denominations**:
The built-in list of **Denominations** a **Currency** starts with.

**Custom denominations**:
The user's edited list of **Denominations** for a **Currency**, which replaces its **Default denominations** from the first edit on.

### Counting

**Ledger**:
Everything the user has counted on this device: the **Counts** and **Custom denominations** of every **Currency**, plus the **Selected currency**.
_Avoid_: State, store, wallet

**Count**:
How many pieces of one **Denomination** the user holds, from 0 to 999,999,999.
_Avoid_: Quantity, amount

**Subtotal**:
A **Denomination** multiplied by its **Count**.

**Total**:
The sum of all **Subtotals** of one **Currency**; there is no cross-currency total and no conversion.
_Avoid_: Balance, sum

**Counted currency**:
A **Currency** whose **Total** is above zero.

**Selected currency**:
The **Currency** currently being counted on the Home screen.
_Avoid_: Active currency, current currency

**Reset counts**:
Setting every **Count** of the **Selected currency** to zero; labelled "Clear All" on its button and "Reset All Counts" in its confirmation.
_Avoid_: Clear, wipe

**Last edited**:
The moment a **Currency**'s **Counts** or **Denominations** last changed; it orders currency lists, most recent first.
