import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

let gridfsBucket;

mongoose.connection.on("connected", () => {
  gridfsBucket = new GridFSBucket(mongoose.connection.db, {
    bucketName: "videos",
  });
});

export const getGridFSBucket = () => gridfsBucket;
