import ExpenseItem from './ExpenseItem'
import './Expense.css'

const Expense = (props) => {
return(
<div className = "expenses">
<ExpenseItem 
      title = {props.expense[0].title} 
      amount ={props.expense[0].amount}
      date = {props.expense[0].date}
      
      ></ExpenseItem>
      <ExpenseItem 
      title = {props.expense[1].title} 
      amount ={props.expense[1].amount}
      date = {props.expense[1].date}
      
      ></ExpenseItem>
</div>
    
)

}

export default Expense