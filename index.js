import express from "express";
import http from "http";
import { FileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);
