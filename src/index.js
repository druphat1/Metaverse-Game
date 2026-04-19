"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const e = require("express");
const db_1 = __importDefault(require("@repo/db"));
const express = require("express");
const app = express();
app.use("api/v1", e.Router);
app.listen(process.env.PORT || 3000);
//# sourceMappingURL=index.js.map