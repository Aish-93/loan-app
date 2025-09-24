import React from 'react';
import { Space, Table, Tag } from 'antd';

const Amort = ({amort}) => {

  const cloumns= [
    {
      title:'Payment No.',
      dataIndex:'month',
      key:'month',

    },
    {
      title:'Principal',
      dataIndex:'principal',
      key:'principal',    
    },
    {
      title:'Interest',
      dataIndex:'interest',
      key:'interest',
    },
    {
      title:'Total Payment',
      render:(text,record) =>(
        <span>{(record?.principal-0) + (record?.interest-0  )}</span>
      ),
      key:'totalPayment',
    },
    {
      title:'Remaining Balance',
      dataIndex:'balance',
      key:'balance',
    }
  ];
  const dataSource = [...amort];

  return (
    <div>
      <h2 className=' p-3 text-2xl'>Amortization Schedule</h2>
      
      <Table dataSource={dataSource} columns={cloumns} pagination={true} />
    </div>
  )
}

export default Amort
