import { useEffect } from "react";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";
import { toast } from "react-toastify";

function OrderNotification({ onNewOrder }) {

    useEffect(() => {

        const socket = new SockJS("https://hariom-restaurant-backend-3.onrender.com/ws");

        const client = new Client({
            webSocketFactory: () => socket,

            reconnectDelay: 5000,

            onConnect: () => {

                console.log("Connected to WebSocket");

                client.subscribe("/topic/orders", (message) => {

                    toast.success(message.body);

                    if (onNewOrder) {
                        onNewOrder();
                    }

                });

            },

            onStompError: (frame) => {

                console.error(frame);

            }

        });

        client.activate();

        return () => {

            client.deactivate();

        };

    }, [onNewOrder]);

    return null;
}

export default OrderNotification;