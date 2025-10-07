"use client";
import React from "react";
import { useRef, useState, useEffect } from "react";
import styles from "./page1.module.css";
// Nota: removido import de `next/dist/build/utils` porque esse módulo traz
// código específico do Node (usa 'fs') e quebra o bundle do cliente.
// Se precisar de funcionalidades de build/time, mova-as para código server-side.

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function Geolocalizacao() {
    const [localizacao, setLocalizacao] = useState(null);
    const mapaRef = useRef(null);

    useEffect(() => {
        const link = document.createElement("link");
        link.href = "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css";
        link.rel = "stylesheet";
        document.head.appendChild(link);

        const script = document.createElement("script");
        script.src = "https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js";
        script.onload = () => {
            navigator.geolocation.getCurrentPosition((pos) => {
                const coords = [pos.coords.longitude, pos.coords.latitude];
                setLocalizacao(coords);

                mapboxgl.accessToken = TOKEN;
                const map = new mapboxgl.Map({
                    container: mapaRef.current,
                    style: "mapbox://styles/mapbox/streets-v11",
                    center: coords,
                    zoom: 14,
                });
                new mapboxgl.Marker({ color: "#FF0000" }).setLngLat(coords).setPopup().setHtml(
                    "<strong>Você está aqui!</strong>"
                ).addTo(map);

            },

                () => alert("É necessário permitir o acesso à localização")
            );
        };
        document.body.appendChild(script);
    }, []);

    return(
        <div className={styles.container}>
            <div ref={mapaRef} className={styles.mapa}>
                {localizacao && (
                    <div className={styles.info}>
                        <h3>Localização Atual</h3>
                        <p>Longitude: {localizacao[0].toFixed(2)}</p>
                        <p>Latitude: {localizacao[1].toFixed(2)}</p>
                    </div>
                )}
            </div>
        </div>
    );
} 