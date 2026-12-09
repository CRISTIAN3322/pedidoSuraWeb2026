import React, { useEffect, useState } from 'react';
import styles from './CuentaRegresivaCierre.module.css';

// 22 de diciembre de 2026 a las 24:00 en America/Bogota (UTC-5, sin horario de verano).
const CIERRE_MS = new Date('2026-12-23T00:00:00-05:00').getTime();

function calcularRestante(ahora = Date.now()) {
    const diferencia = Math.max(0, CIERRE_MS - ahora);
    const totalSegundos = Math.floor(diferencia / 1000);
    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    return {
        dias,
        horas,
        minutos,
        segundos,
        terminado: diferencia <= 0,
    };
}

function dosDigitos(valor) {
    return String(valor).padStart(2, '0');
}

function Unidad({ valor, etiqueta }) {
    return (
        <div className={styles.unidad}>
            <span className={styles.numero}>{dosDigitos(valor)}</span>
            <span className={styles.etiqueta}>{etiqueta}</span>
        </div>
    );
}

export default function CuentaRegresivaCierre() {
    const [tiempo, setTiempo] = useState(null);

    useEffect(() => {
        const actualizar = () => {
            const siguiente = calcularRestante();
            setTiempo(siguiente);
            return siguiente.terminado;
        };

        if (actualizar()) return undefined;

        const id = window.setInterval(() => {
            if (actualizar()) window.clearInterval(id);
        }, 1000);

        return () => window.clearInterval(id);
    }, []);

    const dias = tiempo?.dias ?? 0;
    const horas = tiempo?.horas ?? 0;
    const minutos = tiempo?.minutos ?? 0;
    const segundos = tiempo?.segundos ?? 0;
    const descripcion = tiempo
        ? `Faltan ${dias} días, ${horas} horas, ${minutos} minutos y ${segundos} segundos para el cierre de ventas 2026`
        : 'Calculando el tiempo para el cierre de ventas 2026';

    return (
        <section className={styles.cierre} aria-label="Cuenta regresiva para el cierre de ventas 2026">
            <div className={styles.escena}>
                <img
                    className={styles.grinch}
                    src="/assets/grinch-cierre.png"
                    alt=""
                    width="450"
                    height="389"
                    draggable="false"
                />
                <div className={styles.reloj} role="timer" aria-label={descripcion}>
                    <Unidad valor={dias} etiqueta="Días" />
                    <span className={styles.separador} aria-hidden="true">:</span>
                    <Unidad valor={horas} etiqueta="Horas" />
                    <span className={styles.separador} aria-hidden="true">:</span>
                    <Unidad valor={minutos} etiqueta="Min" />
                    <span className={styles.separador} aria-hidden="true">:</span>
                    <Unidad valor={segundos} etiqueta="Seg" />
                </div>
            </div>
            <p className={styles.letrero}>Días para el cierre de ventas 2026</p>
        </section>
    );
}
