import express from "express";
import {createTransactions, deleteTransaction, getSummaryByUserId, getTransactionsByUserId} from "../controllers/transactionsController.js"

const router = express.Router()

router.get("/:userId", getTransactionsByUserId);

router.post("/", createTransactions);

router.delete("/:id", deleteTransaction);

router.get("/summary/:userId", getSummaryByUserId);

export default router;