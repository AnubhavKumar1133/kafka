const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "dispatch-service",
  brokers: ["localhost:9092"]
});

const consumer = kafka.consumer({
  groupId: "dispatch-group"
});

module.exports = consumer;