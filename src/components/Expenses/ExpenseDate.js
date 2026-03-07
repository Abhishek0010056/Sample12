import './ExpenseDate.css'

const ExpenseDate = (props) => {
    const expenseMonth = props.date.toLocaleString('en-US', { month: 'long' })
    const expenseDay =  props.date.toLocaleString('en-US', { day: '2-digit' })
 const year = props.date.getFullYear()
    return (

        <div className ="expense-date">
            <div className ="expense-date__month">
                {expenseMonth}
            </div>
            <div className = "expense-date__day">
                {expenseDay}
            </div>
            <div className ="expense-date__year">
              {year}
            </div>
        </div>
    )
}

export default ExpenseDate;