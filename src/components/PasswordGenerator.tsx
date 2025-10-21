"use client"
import React, { useCallback, useEffect, useRef, useState } from 'react'
// length, number, character, pasword
const PasswordGenerator = () => {
    const [length, setLength] = useState(8)
    const [numberAllowed, setNumberAllowed] = useState(false)
    const [characterAllowed, setCharacterAllowed] = useState(false)
    const [password, setPassword] = useState("")

    const passwordRef = useRef<HTMLInputElement>(null)

    const copypasswordtoclipboard = useCallback(() =>{
      passwordRef.current?.select();
      window.navigator.clipboard.writeText(password)
    }, [password])



    const passwordGenerator = useCallback(() => {
        let pass = ""
        let alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

        if (numberAllowed) alpha += "0123456789"

        if (characterAllowed) alpha += "!@#$%^&*()-_+="

        for (let i = 1; i <= length; i++) {
            const char = Math.floor(Math.random()* alpha.length + 1)
            pass += alpha.charAt(char)
            
        }
        setPassword(pass)

    }, [length, numberAllowed, characterAllowed, setPassword])

    useEffect(() => {
        passwordGenerator()
    }, [length, numberAllowed, characterAllowed, setPassword])


  return (
    <>
      <div className='w-full max-w-3xl mx-auto shadow-md rounded-lg px-4 py-8 my-9 text-orange-500 bg-gray-800'>
        <div className='flex shadow-lg rounded-lg overflow-hidden mb-4 gap-6'>
            <input 
            type="text"
            value={password}
            className='outline-none w-3/4 text-xl py-4 px-3 bg-white rounded-xl'
            placeholder='password'
            readOnly
            ref={passwordRef}
            />
            <button
            onClick={copypasswordtoclipboard}
            className='bg-blue-700 text-white py-4 px-3 w-1/4 text-xl rounded-xl cursor-pointer'>
                copy
            </button>
        </div>

        <div className='flex text-lg space-x-20'>
            <div className='flex items-center space-x-8'>
                <input 
                type="range"
                onChange={(e) => {setLength(Number(e.target.value))}}
                min={6}
                max={20}
                value={length}
                className='cursor-pointer'  />

                <label htmlFor="">Length {length}</label>
            </div>
            <div className='flex items-center gap-x-2'>
                <input 
                type="checkbox"
                onChange={() => {setNumberAllowed((prev) => !prev)}}
                defaultChecked={numberAllowed}
                className='cursor-pointer'  />

                <label htmlFor="">Number</label>
            </div>
            <div className='flex items-center gap-x-2'>
                <input 
                type="checkbox"
                onChange={() => {setCharacterAllowed((prev) => !prev)}}
                defaultChecked={characterAllowed}
                className='cursor-pointer'  />

                <label htmlFor="">Character</label>
            </div>
        </div>
      </div>
    </>
  )
}

export default PasswordGenerator
