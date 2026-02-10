import axios from 'axios';
import React from 'react';


const axiosInstance = axios.create({
    baseURL: 'https://clubsphere-server-indol.vercel.app/'
})

const useAxios = () => {
    return axiosInstance;
};

export default useAxios;