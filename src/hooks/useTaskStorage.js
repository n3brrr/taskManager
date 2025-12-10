import { useState } from "react";
import useEffect from "react";

const useTaskStorage = () => {
    lazy(() => import("./useTaskStorage"));

}