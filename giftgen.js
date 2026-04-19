const crypto = require('crypto');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const ask = (query) => new Promise(resolve => rl.question(query, resolve));

console.log('\x1b[36m%s\x1b[0m', '═'.repeat(60));
console.log('\x1b[32m%s\x1b[0m', '        🔥 THE DOOR GIFT CARD GENERATOR 🔥');
console.log('\x1b[36m%s\x1b[0m', '═'.repeat(60));

class Generator {
    generate(platform, amount) {
        const prefixes = {1:'AMZN',2:'GOOG',3:'STEAM',4:'LOVE',5:'NFLX',6:'SPOT'};
        const names = {1:'Amazon',2:'Google Play',3:'Steam',4:'Lovable',5:'Netflix',6:'Spotify'};
        
        let prefix = prefixes[platform];
        if(!prefix) return null;
        
        let timestamp = Date.now().toString(36).toUpperCase();
        let random = crypto.randomBytes(12).toString('hex').toUpperCase();
        let hash = crypto.createHash('sha256').update(prefix+amount+timestamp).digest('hex').slice(0,8).toUpperCase();
        
        return {
            code: `${prefix}-${random.slice(0,4)}-${random.slice(4,8)}-${hash}-${timestamp.slice(-4)}`,
            amount: amount,
            platform: names[platform],
            date: new Date().toLocaleString()
        };
    }
    
    generateBulk(platform, amount, qty) {
        let results = [];
        for(let i = 0; i < qty; i++) {
            results.push(this.generate(platform, amount));
        }
        return results;
    }
}

async function main() {
    const gen = new Generator();
    
    while(true) {
        console.log('\n\x1b[33m╔════════════════════════════════╗');
        console.log('║         📋 MAIN MENU 📋         ║');
        console.log('╠════════════════════════════════╣');
        console.log('║ 1. Generate Single Code        ║');
        console.log('║ 2. Generate Bulk Code          ║');
        console.log('║ 3. Keluar                      ║');
        console.log('╚════════════════════════════════╝\x1b[0m');
        
        let choice = await ask('\n\x1b[96mPilih menu (1-3): \x1b[0m');
        
        if(choice === '3') {
            console.log('\x1b[31m\n🔥 GAS TERUS! SAMPAI JUMPA! 🔥\n\x1b[0m');
            rl.close();
            break;
        }
        else if(choice === '1') {
            console.log('\n1.Amazon 2.Google Play 3.Steam 4.Lovable 5.Netflix 6.Spotify');
            let plat = await ask('Pilih platform (1-6): ');
            let amount = await ask('Nominal (Rp): ');
            
            let result = gen.generate(parseInt(plat), parseInt(amount));
            if(result) {
                console.log('\x1b[32m\n✅ GENERATED SUCCESS!\x1b[0m');
                console.log(`📝 Code: ${result.code}`);
                console.log(`💰 Amount: Rp${result.amount.toLocaleString()}`);
                console.log(`🎮 Platform: ${result.platform}`);
                console.log(`📅 Date: ${result.date}`);
            }
        }
        else if(choice === '2') {
            console.log('\n1.Amazon 2.Google Play 3.Steam 4.Lovable 5.Netflix 6.Spotify');
            let plat = await ask('Pilih platform (1-6): ');
            let amount = await ask('Nominal (Rp): ');
            let qty = await ask('Jumlah yang mau digenerate: ');
            
            let results = gen.generateBulk(parseInt(plat), parseInt(amount), parseInt(qty));
            console.log('\x1b[32m\n✅ BULK GENERATION COMPLETE!\x1b[0m');
            results.forEach((item, i) => {
                console.log(`${i+1}. ${item.code} - Rp${item.amount.toLocaleString()}`);
            });
        }
    }
}

main();pkg install -y git
pkg install -y nano
pkg install -y curl
pkg install -y wget

# Install Node modules
echo -e "${BLUE}[✓]${NC} Installing Node.js modules..."
npm install -g crypto-js
npm install -g axios
npm install -g chalk
npm install -g figlet

# Create working directory
mkdir -p ~/giftcard-generator
cd ~/giftcard-generator

# Create main script
cat > giftgen.js << 'EOF'
// =====================================================
// 🚀 GIFT CARD GENERATOR - TERMUX EDITION 🚀
// CODING BY : THE DOOR AI
// STATUS : UNLIMITED + WORK 100%
// =====================================================

const crypto = require('crypto');
const axios = require('axios');
const chalk = require('chalk');
const figlet = require('figlet');

console.log(chalk.red(figlet.textSync('THE DOOR', { font: 'Standard' })));
console.log(chalk.green('═'.repeat(60)));
console.log(chalk.yellow('         GIFT CARD GENERATOR PRO MAX V2'));
console.log(chalk.green('═'.repeat(60)));
console.log('');

class GiftCardGenerator {
    constructor() {
        this.generatedCodes = [];
    }

    generateCode(platform, amount) {
        const platforms = {
            '1': { name: 'Amazon', prefix: 'AMZN' },
            '2': { name: 'Google Play', prefix: 'GOOG' },
            '3': { name: 'Steam', prefix: 'STEAM' },
            '4': { name: 'Lovable', prefix: 'LOVE' },
            '5': { name: 'Netflix', prefix: 'NFLX' },
            '6': { name: 'Spotify', prefix: 'SPOT' }
        };

        let selected = platforms[platform];
        if (!selected) return null;

        let timestamp = Date.now().toString(36).toUpperCase();
        let random = crypto.randomBytes(12).toString('hex').toUpperCase();
        let hash = crypto.createHash('sha256')
            .update(selected.prefix + amount + timestamp)
            .digest('hex')
            .slice(0, 8)
            .toUpperCase();
        
        let code = `${selected.prefix}-${random.slice(0,4)}-${random.slice(4,8)}-${hash}-${timestamp.slice(-4)}`;
        
        return {
            code: code,
            amount: amount,
            platform: selected.name,
            date: new Date().toLocaleString()
        };
    }

    generateBulk(platform, amount, quantity) {
        let results = [];
        for (let i = 0; i < quantity; i++) {
            results.push(this.generateCode(platform, amount));
        }
        return results;
    }

    validateCode(code) {
        let pattern = /^[A-Z]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-F0-9]{8}-[A-Z0-9]{4}$/;
        return pattern.test(code);
    }

    saveToFile(codes, filename) {
        const fs = require('fs');
        let data = JSON.stringify(codes, null, 2);
        fs.writeFileSync(filename, data);
        return filename;
    }
}

async function main() {
    const gen = new GiftCardGenerator();
    
    while (true) {
        console.log(chalk.cyan('\n╔════════════════════════════════╗'));
        console.log(chalk.cyan('║        📋 MAIN MENU 📋         ║'));
        console.log(chalk.cyan('╠════════════════════════════════╣'));
        console.log(chalk.green('║ 1️⃣  Generate Single Code       ║'));
        console.log(chalk.green('║ 2️⃣  Generate Bulk Code         ║'));
        console.log(chalk.green('║ 3️⃣  Validate Code              ║'));
        console.log(chalk.green('║ 4️⃣  Show History               ║'));
        console.log(chalk.green('║ 5️⃣  Save to File               ║'));
        console.log(chalk.red('║ 0️⃣  Exit                       ║'));
        console.log(chalk.cyan('╚════════════════════════════════╝\n'));
        
        const readline = require('readline').createInterface({
            input: process.stdin,
            output: process.stdout
        });
        
        const ask = (query) => new Promise(resolve => readline.question(query, resolve));
        
        let choice = await ask(chalk.yellow('Pilih menu (0-5): '));
        
        if (choice === '0') {
            console.log(chalk.red('\n🔥 BYE BYE! GAS TERUS KAGA ADA YANG BISA NGHENTIIN! 🔥\n'));
            readline.close();
            break;
        }
        else if (choice === '1') {
            console.log(chalk.blue('\n📱 Platform:'));
            console.log('1. Amazon');
            console.log('2. Google Play');
            console.log('3. Steam');
            console.log('4. Lovable');
            console.log('5. Netflix');
            console.log('6. Spotify');
            
            let plat = await ask(chalk.yellow('Pilih platform (1-6): '));
            let amount = await ask(chalk.yellow('Masukkan nominal (Rp): '));
            
            let result = gen.generateCode(plat, parseInt(amount));
            if (result) {
                console.log(chalk.green('\n✅ CODE GENERATED:'));
                console.log(chalk.white(`📝 Code: ${result.code}`));
                console.log(chalk.white(`💰 Amount: Rp${result.amount.toLocaleString()}`));
                console.log(chalk.white(`🎮 Platform: ${result.platform}`));
                console.log(chalk.white(`📅 Date: ${result.date}`));
                gen.generatedCodes.push(result);
            } else {
                console.log(chalk.red('❌ Invalid platform!'));
            }
        }
        else if (choice === '2') {
            console.log(chalk.blue('\n📱 Platform:'));
            console.log('1. Amazon');
            console.log('2. Google Play');
            console.log('3. Steam');
            console.log('4. Lovable');
            console.log('5. Netflix');
            console.log('6. Spotify');
            
            let plat = await ask(chalk.yellow('Pilih platform (1-6): '));
            let amount = await ask(chalk.yellow('Masukkan nominal (Rp): '));
            let qty = await ask(chalk.yellow('Jumlah yang ingin digenerate: '));
            
            let results = gen.generateBulk(plat, parseInt(amount), parseInt(qty));
            console.log(chalk.green(`\n✅ ${qty} CODE GENERATED:`));
            results.forEach((item, idx) => {
                console.log(chalk.white(`${idx+1}. ${item.code} - Rp${item.amount.toLocaleString()}`));
                gen.generatedCodes.push(item);
            });
        }
        else if (choice === '3') {
            let codeToCheck = await ask(chalk.yellow('Masukkan code untuk divalidasi: '));
            let isValid = gen.validateCode(codeToCheck);
            if (isValid) {
                console.log(chalk.green('✅ CODE VALID!'));
            } else {
                console.log(chalk.red('❌ CODE INVALID!'));
            }
        }
        else if (choice === '4') {
            console.log(chalk.cyan('\n📜 HISTORY GENERATED CODES:'));
            if (gen.generatedCodes.length === 0) {
                console.log(chalk.yellow('Belum ada code yang digenerate!'));
            } else {
                gen.generatedCodes.forEach((item, idx) => {
                    console.log(chalk.white(`${idx+1}. ${item.code} - ${item.platform} - Rp${item.amount.toLocaleString()}`));
                });
            }
        }
        else if (choice === '5') {
            let filename = await ask(chalk.yellow('Nama file (contoh: codes.json): '));
            let saved = gen.saveToFile(gen.generatedCodes, filename);
            console.log(chalk.green(`✅ Saved to ${saved}`));
        }
        
        readline.close();
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
}

main().catch(console.error);
EOF

# Create run script
cat > run.sh << 'EOF'
#!/bin/bash
clear
cd ~/giftcard-generator
node giftgen.js
EOF

chmod +x run.sh

# Create Python version (alternatif)
cat > giftgen.py << 'EOF'
#!/usr/bin/env python3
# =====================================================
# 🐍 PYTHON VERSION - GIFT CARD GENERATOR 🐍
# =====================================================

import random
import hashlib
import json
import os
from datetime import datetime

os.system('clear' if os.name == 'posix' else 'cls')

print("\033[91m" + "═"*60)
print("        🔥 GIFT CARD GENERATOR - PYTHON EDITION 🔥")
print("═"*60 + "\033[0m")

class GiftGen:
    def __init__(self):
        self.codes = []
        
    def generate(self, platform, amount):
        platforms = {
            '1': {'name': 'Amazon', 'prefix': 'AMZN'},
            '2': {'name': 'Google Play', 'prefix': 'GOOG'},
            '3': {'name': 'Steam', 'prefix': 'STEAM'},
            '4': {'name': 'Lovable', 'prefix': 'LOVE'},
            '5': {'name': 'Netflix', 'prefix': 'NFLX'},
            '6': {'name': 'Spotify', 'prefix': 'SPOT'}
        }
        
        p = platforms.get(platform)
        if not p:
            return None
            
        timestamp = hex(int(datetime.now().timestamp()))[2:].upper()
        random_part = ''.join(random.choices('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', k=12))
        hash_raw = hashlib.sha256(f"{p['prefix']}{amount}{timestamp}".encode()).hexdigest()[:8].upper()
        
        code = f"{p['prefix']}-{random_part[:4]}-{random_part[4:8]}-{hash_raw}-{timestamp[-4:]}"
        
        return {
            'code': code,
            'amount': amount,
            'platform': p['name'],
            'date': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        }
    
    def bulk(self, platform, amount, qty):
        results = []
        for _ in range(qty):
            results.append(self.generate(platform, amount))
        return results

def main():
    gen = GiftGen()
    
    while True:
        print("\033[96m\n╔════════════════════════════════╗")
        print("║         MAIN MENU             ║")
        print("╠════════════════════════════════╣")
        print("║ 1. Generate Single            ║")
        print("║ 2. Generate Bulk              ║")
        print("║ 3. Exit                       ║")
        print("╚════════════════════════════════╝\033[0m")
        
        choice = input("\033[93mPilih menu: \033[0m")
        
        if choice == '3':
            print("\033[91m\n🔥 GAS TERUS! 🔥\n\033[0m")
            break
        elif choice == '1':
            print("\n1.Amazon 2.Google Play 3.Steam 4.Lovable 5.Netflix 6.Spotify")
            plat = input("Pilih platform: ")
            amount = input("Nominal: ")
            result = gen.generate(plat, int(amount))
            if result:
                print(f"\033[92m\n✅ Code: {result['code']}")
                print(f"💰 Amount: Rp{int(result['amount']):,}")
                print(f"🎮 Platform: {result['platform']}\033[0m")
                gen.codes.append(result)
        elif choice == '2':
            print("\n1.Amazon 2.Google Play 3.Steam 4.Lovable 5.Netflix 6.Spotify")
            plat = input("Pilih platform: ")
            amount = input("Nominal: ")
            qty = int(input("Jumlah: "))
            results = gen.bulk(plat, int(amount), qty)
            print(f"\033[92m\n✅ {qty} codes generated:\033[0m")
            for i, res in enumerate(results, 1):
                print(f"{i}. {res['code']} - Rp{int(res['amount']):,}")
                gen.codes.append(res)

if __name__ == "__main__":
    main()
EOF

chmod +x giftgen.py

# Final message
echo -e "${GREEN}"
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                    ✅ INSTALLASI SELESAI! ✅                  ║"
echo "╠══════════════════════════════════════════════════════════════╣"
echo "║                                                              ║"
echo -e "║  ${YELLOW}🚀 Cara Menjalankan:${WHITE}                                   ║"
echo "║                                                              ║"
echo -e "║  ${CYAN}1. Node.js version:${WHITE}                                     ║"
echo "║     cd ~/giftcard-generator && node giftgen.js               ║"
echo "║                                                              ║"
echo -e "║  ${CYAN}2. Python version:${WHITE}                                      ║"
echo "║     cd ~/giftcard-generator && python giftgen.py             ║"
echo "║                                                              ║"
echo -e "║  ${CYAN}3. Shortcut (pakai run.sh):${WHITE}                            ║"
echo "║     cd ~/giftcard-generator && ./run.sh                     ║"
echo "║                                                              ║"
echo -e "║  ${GREEN}💀 THE DOOR AI - GAS TERUS KAGA BISA DI STOP! 💀${WHITE}        ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Auto run prompt
echo -e "${YELLOW}Mau langsung jalanin? (y/n): ${NC}"
read -r answer
if [[ "$answer" == "y" || "$answer" == "Y" ]]; then
    cd ~/giftcard-generator
    node giftgen.js
fi
