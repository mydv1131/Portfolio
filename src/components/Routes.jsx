import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Home';
import Navbar from './Navbar';
import Github from './Github';
import Skills from './Skills';
import LeetCode from './LeetCode';
import Resume from './Resume';
const AppRoutes = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path='/Github' element={<Github />} />
                <Route path='/Skills' element={<Skills />} />
                <Route path='/leetcode' element={<LeetCode />} />
                <Route path='/resume' element={<Resume />} />
            </Routes>
        </>
    );
};

export default AppRoutes;