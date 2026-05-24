const express = require('express');
const consumer = require('./consumer');

const app = express();
const port = 8081;
const hostname = 'localhost';

app.use(express.json());

async function startConsumer() {

  await consumer.connect();

  await consumer.subscribe({
    topic: "orders",
    fromBeginning: true
  });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {

      const order = JSON.parse(
        message.value.toString()
      );

      console.log("Received Order:", order);

      console.log(
        `Dispatching order ${order.orderId}`
      );

    }
  });

  app.get('/', (req, res) => {
    res.send('Dispatch Service Running!');
  });

  app.listen(port, hostname, () => {
    console.log(
      `Dispatch service running at http://${hostname}:${port}/`
    );
  });

}

startConsumer();