import React from 'react';
import type {ReactNode} from 'react';
import styles from './styles.module.css';

// Static "recommended hubs" cards for the landing page. The name links to the
// hub's DCHublist listing; the Connect button is the adcs:// URI (with keyprint)
// that opens the visitor's Direct Connect client.
type Hub = {name: string; address: string; connect: string; info: string};

const HUBS: Hub[] = [
  {
    name: 'DCDev Hub',
    address: 'adcs://hub.dcbase.org:16591',
    connect:
      'adcs://hub.dcbase.org:16591/?kp=SHA256/ATFW63HSK5RSOSSOGJ7GIRNEDWNQY7YK2GPZ3PKLSFVFZZTVL2ZA',
    info: 'https://dchublist.org/index.php?page=showhub&id=176',
  },
  {
    name: 'uhub dev central',
    address: 'adcs://adc.uhub.org:1511',
    connect:
      'adcs://adc.uhub.org:1511/?kp=SHA256/34PTPCDDEKHBRR2FLP45VXGUIZREQG6DQOMAUR65LBIZHTXNMV5Q',
    info: 'https://dchublist.org/index.php?page=showhub&id=2922',
  },
];

export default function RecommendedHubs({
  labels,
}: {
  labels?: {connect?: string};
}): ReactNode {
  const connectLabel = labels?.connect ?? 'Connect';
  return (
    <div className={styles.grid}>
      {HUBS.map((h) => (
        <div key={h.name} className={styles.card}>
          <a
            className={styles.name}
            href={h.info}
            target="_blank"
            rel="noopener noreferrer">
            {h.name}
          </a>
          <code className={styles.address}>{h.address}</code>
          <a className={styles.connect} href={h.connect}>
            {connectLabel}
          </a>
        </div>
      ))}
    </div>
  );
}
