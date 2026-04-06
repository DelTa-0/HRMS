// import amqp from "amqplib";
// import dotenv from "dotenv";
// dotenv.config();

// const RABBITMQ_URL = process.env.RABBITMQ_URL!;
// const EXCHANGE_NAME = process.env.EXCHANGE_NAME!;
// const ROUTING_KEY = process.env.ROUTING_KEY!;
// const QUEUE_NAME = "hrms_vacancy_queue";

// export async function consumeVacancies() {
//   try {
//     const connection = await amqp.connect(RABBITMQ_URL);
//     const channel = await connection.createChannel();

//     await channel.assertExchange(EXCHANGE_NAME, "direct", { durable: true });
//     await channel.assertQueue(QUEUE_NAME, { durable: true });
//     await channel.bindQueue(QUEUE_NAME, EXCHANGE_NAME, ROUTING_KEY);

//     console.log("Waiting for vacancy messages...");

//     channel.consume(QUEUE_NAME, (msg) => {
//       if (msg) {
//         const vacancy = JSON.parse(msg.content.toString());
//         console.log("Received vacancy in HRMS:", JSON.stringify(vacancy));

//         channel.ack(msg);
//       }
//     });
//   } catch (err) {
//     console.error("Error consuming messages:", err);
//   }
// }
