import React,{useEffect, useState} from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import Amort from './Amort';

const Tile = (props) => {
    const { title } = props;

    const[loanAmount, setLoanAmount] = useState('');
    const[interestRate, setInterestRate] = useState('');  
    const[loanTenure, setLoanTenure] = useState('');
    const[emi, setEmi] = useState(0);
    const[totalPayment, setTotalPayment] = useState(0);
    const[totalInterest, setTotalInterest] = useState(0);
    const [amort,setAmort] = useState([{}]);


   const handleLoanCalculation = () => {
        // Logic to calculate EMI, interest, and total payment
        const monthlyRate = interestRate / 12 / 100; // Convert annual rate to monthly and percentage to decimal
        const tenureMonths = loanTenure * 12; // Convert years to months

        const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
        setEmi(emi);
        setTotalPayment(emi * tenureMonths);
        setTotalInterest(emi * tenureMonths - loanAmount);

        // Update the state or UI with the calculated values
    }

    const handleReset = () => {
        setLoanAmount('');
        setInterestRate('');
        setLoanTenure('');
        setEmi(0);
        setTotalPayment(0);
        setTotalInterest(0);
    }
const getAmortizationSchedule = (principal,interestRate,tenure,emi) => {
    let schedule = [];
    let balance = principal;
    let monthlyRate = interestRate / 12 / 100; 
 

    for( let i= 1;i <= tenure *12 ;i++){
        let interest = balance * monthlyRate;
        let principal = emi - interest;
        balance -= principal;
        schedule.push({
            month: i,
            principal: principal.toFixed(2),
            interest: interest.toFixed(2),
            balance: balance > 0 ? balance.toFixed(2) : 0
        });
    }
    return schedule;
}
useEffect(() => {
    if(emi > 0){
        const schedule = getAmortizationSchedule(loanAmount,interestRate,loanTenure,emi);
        console.log(schedule);
        setAmort(schedule);
    }
  },[emi,interestRate,loanAmount,loanTenure]);


  return (
    <div className='bg-white shadow-lg rounded-lg p-6 h-[800px] m-4 w-1/3'>
      <h2 className='text-2xl font-bold text-center'>Your {title} Loan Details</h2>
      <div className='flex justify-between mt-4'>
        <div className='w-1/3 p-4 border mx-2 border-gray-400 rounded-lg'>
          <label className='text-lg font-semibold'>Loan Amount</label>
          <input type="number" className='border rounded w-full p-2 mt-2'
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)} placeholder='Enter amount' />
        </div>
        <div className='w-1/3 p-4 border mx-2 border-gray-400 rounded-lg'>
         <label className='text-lg font-semibold'>Interest Rate % per annum</label>
          <input type="number" className='border rounded w-full p-2 mt-2'
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)} placeholder='Enter Rate' />
        </div>
        <div className='w-1/3 p-4 border mx-2 border-gray-400 rounded-lg'>
         <label className='text-lg font-semibold'>Loan Tenure (in years)</label>
          <input type="number" className='border rounded w-full p-2 mt-2'
          value={loanTenure}
          onChange={(e) => setLoanTenure(e.target.value)} placeholder='Enter Tenure' />
        </div>
      </div>

      <div>
        <button className='bg-blue-500 text-white px-4 py-2 rounded mt-6 w-full'
        onClick={() => {handleLoanCalculation()}}>Calculate EMI</button>
        <p className='text-center mt-4'>EMI: <span className='font-bold'>₹{emi.toFixed(2)} per month</span></p>
        <button className='bg-green-500 text-white px-4 py-2 rounded mt-2 w-full'
        onClick={handleReset}>Reset</button>
      </div>
      <div className='mt-4 p-4'>
        <p>Total Payment: <span className='font-bold'>₹{totalPayment.toFixed(2)}</span></p>
        <p>Total Interest: <span className='font-bold'>₹{totalInterest.toFixed(2)}</span></p>
        </div>
        <div className='m-4 flex justify-center'>
            <div style={{ width: 200, height: 100 }}>
                <CircularProgressbar
                value={totalPayment-totalInterest}
                maxValue={totalPayment}
                text={`${(((totalPayment-totalInterest)/totalPayment )*100).toFixed(2)}%`}
                strokeWidth={10}
                styles={buildStyles({
                    rotation: 0.75,
                    pathColor: `rgba(62, 152, 199, ${totalPayment-totalInterest})`,
                    textColor: '#f88',
                    trailColor: '#d6d6d6'
                })}

                circleRatio={0.5}
                />

            </div>
              
        </div>
        <div className='text-center mt-4'>  
            <Amort  amort={amort}/>
            </div>
    </div>
  )
}

export default Tile
