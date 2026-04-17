import React, { useState,useCallback } from 'react'
import { useNavigate } from 'react-router-dom';
import './index.css'

const ZegoClod = () => {
    const [value, setValue] = useState();
    const Navigate=useNavigate()
    const joinRoom=useCallback(
        ()=>{
            Navigate(`/room/${value}`)
        },
        [Navigate,value]
    )
    // return (
    //     <>
    //         <input type='text' placeholder='Enter Room Id' onChange={(e) => setValue(e.target.value)} />
    //         <button onClick={joinRoom}>JOIN</button>

    //     </>
    // )

    return(
        <div class="main-container">
        <section class="visual-section">
            <div class="glass-card main-video">
                <div class="user-tag">Sakshi Ghanwat</div>
                <div class="video-placeholder">
                    <div class="status-dot"></div>
                </div>
                <div class="controls">
                    <div class="btn-circle">🎤</div>
                    <div class="btn-circle">📷</div>
                    <div class="btn-circle hangup">📞</div>
                    <div class="btn-circle">🖥️</div>
                </div>
            </div>
            
            <div class="participants-grid">
                <div class="mini-card">Abhi.</div>
                <div class="mini-card">Swati.</div>
                <div class="mini-card">Sahil.</div>
            </div>
        </section>

        <section class="form-section">
            <div class="form-wrapper">
                <h2>Ready to join?</h2>
                <p>Enter your room ID to connect with your team instantly.</p>
                
                <div class="input-group">
                    <input type='text' placeholder='Enter Room Id' onChange={(e) => setValue(e.target.value)} />
                    <button onClick={joinRoom}>JOIN</button>
                </div>
            </div>
        </section>
    </div>
    )
}

export default ZegoClod