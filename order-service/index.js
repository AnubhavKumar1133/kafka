const express = require('express');
const producer = require('./producer');
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();
const port = 8080;
const hostname = 'localhost';
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use(express.json());

async function startServer() {

  await producer.connect();

  app.get('/', (req, res) => {
    res.send('Hello World!');
  });

  /**
 * @swagger
 * /order:
 *   post:
 *     summary: Create an order
 *     description: Sends order event to Kafka
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               orderId:
 *                 type: integer
 *               product:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order received
 */
  app.post('/order', async (req, res) => {

    try {

      await producer.send({
        topic: "orders",
        messages: [
          {
            value: JSON.stringify(req.body)
          }
        ]
      });

      console.log("Order sent to Kafka:", req.body);

      res.status(200).json({
        message: "Order received!"
      });

    } catch (error) {

      console.error("Kafka Error:", error);

      res.status(500).json({
        error: "Failed to send order"
      });

    }

  });

  app.listen(port, hostname, () => {
    console.log(
      `Order service running at http://${hostname}:${port}/`
    );
  });

}

startServer();