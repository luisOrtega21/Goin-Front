import React, { useState } from 'react';

export default function Footer() {

    let companyName = 'GoIn Software';
    let currentYear = '2021';

    return (
        <div style={{textAlign:'center'}} className='text-xs md:text-sm'>
            <h1>Copyright © {currentYear}. All Rights Reserved. {companyName}</h1>
        </div>
    )
}