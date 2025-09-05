document.addEventListener('DOMContentLoaded', function() {
    const foodCartBody = document.querySelector('#foodCart tbody');
    const addRowBtn = document.getElementById('addRow');
    const totalAmountSpan = document.getElementById('totalAmount');
    const discountInput = document.getElementById('discount');
    const discountedAmountSpan = document.getElementById('discountedAmount');
    const gstInput = document.getElementById('gst');
    const finalBillSpan = document.getElementById('finalBill');

    function createCartRow() {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" placeholder="Item" class="item"></td>
            <td><input type="number" min="1" value="1" class="quantity"></td>
            <td><input type="number" min="0" value="0" class="rate"></td>
            <td><input type="number" value="0" class="price" readonly></td>
            <td><button class="removeRow">🗑️</button></td>
        `;
        foodCartBody.appendChild(tr);
        attachRowEvents(tr);
    }

    function attachRowEvents(tr) {
        const itemInput = tr.querySelector('.item');
        const quantityInput = tr.querySelector('.quantity');
        const rateInput = tr.querySelector('.rate');
        const priceInput = tr.querySelector('.price');
        const removeBtn = tr.querySelector('.removeRow');

        // Get items and rates from Menu.csv
        const menuItems = [
            "Veg Pizza",
            "Mix Veg Pizza",
            "Corn Cheese Pizza",
            "Plain Cheese Pizza",
            "Paneer 65 Pizza",
            "Mix Paneer Pizza",
            "Chicken Kimma Pizza",
            "Chicken Ball Pizza",
            "Chicken 65 Pizza",
            "Tandoori Chicken Pizza",
            "Chicken Nuggets Pizza",
            "Veg Wrap",
            "Paneer 65 Wrap",
            "Mixed Veg Cheese Wrap",
            "Light Café Special Veg Wrap",
            "Chicken 65 Wrap",
            "Chicken Kite Wrap",
            "Chicken Tandoor Wrap",
            "Chicken Butter Wrap",
            "Chicken Cheese Wrap",
            "Zinger Wrap",
            "Light Café Special Wrap",
            "Veg Burger",
            "Veg Cheese Burger",
            "Paneer Burger",
            "Paneer 65  Burger",
            "Chicken Burger",
            "Chicken 65 Burger",
            "Chicken Crispy Burger",
            "Chicken Nuggets Burger",
            "Light Café Special Burger",
            "Veg Sandwich",
            "American Corn Sandwich",
            "Plain Cheese Sandwich",
            "Paneer 65 Sandwich",
            "Chicken Sandwich",
            "Chicken 65 Sandwich",
            "Tandoori Chicken Sandwich",
            "Egg Sandwich",
            "TEA",
            "Chocolate Tea",
            "Coffee SMALL",
            "Coffee LARGE",
            "LEMON TEA SMALL",
            "LEMON TEA LARGE",
            "GREEN TEA SMALL",
            "GREEN TEA LARGE",
            "Crispy Chicken LEG (1P)",
            "Crispy Chicken CHEST (1P)",
            "Crispy Chicken LEG / CHEST (5P)",
            "Crispy HOT Chicken WINGS (2P)",
            "Crispy HOT Chicken WINGS (4P)",
            "Crispy HOT Chicken WINGS (6P)",
            "Crispy HOT Chicken WINGS (10P)",
            "FISH Finger (BASA FISH) (3P)",
            "FISH Finger (6P)",
            "FISH Finger (10P)",
            "FISH FRY (VETKI) (1P)",
            "FISH FRY (3P)",
            "FISH FRY (5P)",
            "KOREAN HOT WINGS (3P)",
            "KOREAN HOT WINGS (5P)",
            "KOREAN HOT WINGS (6P)",
            "KOREAN HOT WINGS (10P)",
            "Crispy Chicken STRIP (3P)",
            "Crispy Chicken STRIP (6P)",
            "Crispy Chicken STRIP (10P)",
            "KOREAN HOT STRIP (2P)",
            "KOREAN HOT STRIP (5P)",
            "KOREAN HOT STRIP (10P)",
            "Chicken POPCORN MEDIUM (20P)",
            "Chicken POPCORN MEDIUM (30P)",
            "Chicken Nugget (5P)",
            "Chicken Nugget (10P)"
        ];
        const menuRates = {
            "Veg Pizza": 120,
            "Mix Veg Pizza": 130,
            "Corn Cheese Pizza": 140,
            "Plain Cheese Pizza": 110,
            "Paneer 65 Pizza": 150,
            "Mix Paneer Pizza": 170,
            "Chicken Kimma Pizza": 190,
            "Chicken Ball Pizza": 200,
            "Chicken 65 Pizza": 220,
            "Tandoori Chicken Pizza": 220,
            "Chicken Nuggets Pizza": 250,
            "Veg Wrap": 90,
            "Paneer 65 Wrap": 120,
            "Mixed Veg Cheese Wrap": 110,
            "Light Café Special Veg Wrap": 140,
            "Chicken 65 Wrap": 120,
            "Chicken Kite Wrap": 120,
            "Chicken Tandoor Wrap": 140,
            "Chicken Butter Wrap": 120,
            "Chicken Cheese Wrap": 150,
            "Zinger Wrap": 130,
            "Light Café Special Wrap": 170,
            "Veg Burger": 80,
            "Veg Cheese Burger": 100,
            "Paneer Burger": 110,
            "Paneer 65  Burger": 120,
            "Chicken Burger": 120,
            "Chicken 65 Burger": 110,
            "Chicken Crispy Burger": 120,
            "Chicken Nuggets Burger": 140,
            "Light Café Special Burger": 160,
            "Veg Sandwich": 80,
            "American Corn Sandwich": 90,
            "Plain Cheese Sandwich": 80,
            "Paneer 65 Sandwich": 120,
            "Chicken Sandwich": 110,
            "Chicken 65 Sandwich": 120,
            "Tandoori Chicken Sandwich": 160,
            "Egg Sandwich": 120,
            "TEA": 20,
            "Chocolate Tea": 25,
            "Coffee SMALL": 25,
            "Coffee LARGE": 40,
            "LEMON TEA SMALL": 25,
            "LEMON TEA LARGE": 35,
            "GREEN TEA SMALL": 25,
            "GREEN TEA LARGE": 40,
            "Crispy Chicken LEG (1P)": 90,
            "Crispy Chicken CHEST (1P)": 90,
            "Crispy Chicken LEG / CHEST (5P)": 440,
            "Crispy HOT Chicken WINGS (2P)": 99,
            "Crispy HOT Chicken WINGS (4P)": 190,
            "Crispy HOT Chicken WINGS (6P)": 290,
            "Crispy HOT Chicken WINGS (10P)": 490,
            "FISH Finger (BASA FISH) (3P)": 90,
            "FISH Finger (6P)": 180,
            "FISH Finger (10P)": 300,
            "FISH FRY (VETKI) (1P)": 90,
            "FISH FRY (3P)": 270,
            "FISH FRY (5P)": 420,
            "KOREAN HOT WINGS (3P)": 90,
            "KOREAN HOT WINGS (5P)": 150,
            "KOREAN HOT WINGS (6P)": 180,
            "KOREAN HOT WINGS (10P)": 280,
            "Crispy Chicken STRIP (3P)": 100,
            "Crispy Chicken STRIP (6P)": 200,
            "Crispy Chicken STRIP (10P)": 310,
            "KOREAN HOT STRIP (2P)": 80,
            "KOREAN HOT STRIP (5P)": 200,
            "KOREAN HOT STRIP (10P)": 380,
            "Chicken POPCORN MEDIUM (20P)": 120,
            "Chicken POPCORN MEDIUM (30P)": 160,
            "Chicken Nugget (5P)": 90,
            "Chicken Nugget (10P)": 170
        };

        // Autocomplete for Item (dynamic dropdown)
        function dynamicAutocomplete(input, options) {
            input.setAttribute('autocomplete', 'off');
            let list;
            let currentFocus = -1;
            input.addEventListener('input', function() {
                closeList();
                const val = input.value.trim().toLowerCase();
                if (!val) return;
                list = document.createElement('div');
                list.className = 'autocomplete-list';
                input.parentNode.style.position = 'relative';
                input.parentNode.appendChild(list);
                let filtered = options.filter(opt => opt.toLowerCase().includes(val));
                filtered.forEach((opt, idx) => {
                    const itemDiv = document.createElement('div');
                    itemDiv.textContent = opt;
                    itemDiv.tabIndex = 0;
                    itemDiv.addEventListener('mousedown', function(e) {
                        input.value = opt;
                        closeList();
                        input.dispatchEvent(new Event('change'));
                    });
                    itemDiv.addEventListener('keydown', function(e) {
                        if (e.key === 'Enter') {
                            input.value = opt;
                            closeList();
                            input.dispatchEvent(new Event('change'));
                            input.blur();
                        }
                    });
                    list.appendChild(itemDiv);
                });
                currentFocus = -1;
            });
            input.addEventListener('keydown', function(e) {
                if (!list) return;
                let items = list.querySelectorAll('div');
                if (e.key === 'ArrowDown') {
                    currentFocus++;
                    addActive(items);
                } else if (e.key === 'ArrowUp') {
                    currentFocus--;
                    addActive(items);
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (currentFocus > -1 && items[currentFocus]) {
                        items[currentFocus].dispatchEvent(new Event('mousedown'));
                    }
                }
            });
            input.addEventListener('blur', function() {
                setTimeout(closeList, 150);
            });
            function addActive(items) {
                if (!items) return;
                removeActive(items);
                if (currentFocus >= items.length) currentFocus = 0;
                if (currentFocus < 0) currentFocus = items.length - 1;
                items[currentFocus].classList.add('autocomplete-active');
                items[currentFocus].focus();
            }
            function removeActive(items) {
                items.forEach(item => item.classList.remove('autocomplete-active'));
            }
            function closeList() {
                if (list) list.remove();
                list = null;
                currentFocus = -1;
            }
        }
        dynamicAutocomplete(itemInput, menuItems);

        // Autofill Rate when Item is selected
        itemInput.addEventListener('input', function() {
            const val = itemInput.value.trim();
            if (menuRates.hasOwnProperty(val)) {
                rateInput.value = menuRates[val];
            } else {
                rateInput.value = 0;
            }
            updatePrice();
        });
        itemInput.addEventListener('change', function() {
            const val = itemInput.value.trim();
            if (menuRates.hasOwnProperty(val)) {
                rateInput.value = menuRates[val];
            } else {
                rateInput.value = 0;
            }
            updatePrice();
        });

        function updatePrice() {
            const quantity = parseInt(quantityInput.value) || 1;
            const rate = parseFloat(rateInput.value) || 0;
            const price = quantity * rate;
            priceInput.value = price;
            updateBillSummary();
        }

        quantityInput.addEventListener('input', updatePrice);
        rateInput.addEventListener('input', updatePrice);
        updatePrice();
        removeBtn.addEventListener('click', function() {
            tr.remove();
            updateBillSummary();
        });
    }

    function updateBillSummary() {
        let total = 0;
        document.querySelectorAll('.price').forEach(priceInput => {
            total += parseFloat(priceInput.value) || 0;
        });
        totalAmountSpan.textContent = `₹${total}`;

        const discount = parseFloat(discountInput.value) || 0;
        const discountedAmount = total * (100 - discount) / 100;
        discountedAmountSpan.textContent = `₹${discountedAmount.toFixed(2)}`;

        const gst = parseFloat(gstInput.value) || 0;
        const finalBill = discountedAmount * (100 + gst) / 100;
        finalBillSpan.textContent = `₹${finalBill.toFixed(2)}`;
    }

    addRowBtn.addEventListener('click', createCartRow);
    discountInput.addEventListener('input', updateBillSummary);
    gstInput.addEventListener('input', updateBillSummary);

    // Checkout button functionality
    const checkoutBtn = document.getElementById('checkout');
    const checkoutModal = document.getElementById('checkoutModal');
    const closeModal = document.getElementById('closeModal');
    const checkoutItemsDiv = document.getElementById('checkoutItems');
    const checkoutFinalBill = document.getElementById('checkoutFinalBill');
    const createBillBtn = document.getElementById('createBillBtn');

    checkoutBtn.addEventListener('click', function() {
        // Gather all cart rows
        const rows = Array.from(document.querySelectorAll('#foodCart tbody tr'));
        let itemsHtml = '<table><thead><tr><th>Item</th><th>Quantity</th><th>Rate</th><th>Price</th></tr></thead><tbody>';
        rows.forEach(row => {
            const item = row.querySelector('.item').value;
            const quantity = row.querySelector('.quantity').value;
            const rate = row.querySelector('.rate').value;
            const price = row.querySelector('.price').value;
            itemsHtml += `<tr><td>${item}</td><td>${quantity}</td><td>${rate}</td><td>${price}</td></tr>`;
        });
        itemsHtml += '</tbody></table>';
        checkoutItemsDiv.innerHTML = itemsHtml;
        // Show final bill
        checkoutFinalBill.textContent = document.getElementById('finalBill').textContent;
        checkoutModal.style.display = 'flex';
    });
    closeModal.addEventListener('click', function() {
        checkoutModal.style.display = 'none';
    });
    createBillBtn.addEventListener('click', function() {
        // Get bill info
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const min = String(now.getMinutes()).padStart(2, '0');
        const billNo = `LightCafe_${dd}${mm}${hh}${min}`;
        const billDate = `${dd}/${mm}/${now.getFullYear()} ${hh}:${min}`;
        const customerName = document.getElementById('customerName').value;
        const mobileNumber = document.getElementById('mobileNumber').value;
        const finalBill = document.getElementById('finalBill').textContent.replace(/[^\d.]/g, '');
        const tagline = document.querySelector('.tagline').textContent;
        // Get items
        const rows = Array.from(document.querySelectorAll('#foodCart tbody tr'));
        let items = rows.map(row => ({
            item: row.querySelector('.item').value,
            quantity: row.querySelector('.quantity').value,
            rate: row.querySelector('.rate').value,
            price: row.querySelector('.price').value
        }));
        // Get bill summary
        const totalAmount = document.getElementById('totalAmount').textContent.replace(/[^\d.]/g, '');
        const discountedAmount = document.getElementById('discountedAmount').textContent.replace(/[^\d.]/g, '');
        const discount = document.getElementById('discount').value;
        const gst = document.getElementById('gst').value;

        // Generate PDF
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        doc.setFont('times', 'normal');
        let y = 20;
        // Logo (convert to base64 if possible)
        const logoImg = document.querySelector('.logo');
        function addLogoAndContinue(logoDataUrl) {
            if (logoDataUrl) {
                doc.addImage(logoDataUrl, 'PNG', 80, y, 40, 30);
                y += 35;
            }
            // Stylish Title
            doc.setFont('times', 'bolditalic');
            doc.setFontSize(28);
            doc.setTextColor(184, 134, 11);
            doc.text('LIGHT CAFE', 105, y, { align: 'center' });
            doc.setTextColor(0, 0, 0);
            doc.setFont('times', 'normal');
            y += 14;
            doc.setFontSize(14);
            // Bill Number and Date/Time in one line
            doc.text(`Bill Number: ${billNo}    Date & Time: ${billDate}`, 105, y, { align: 'center' });
            y += 12;
            // Items Table with full border (inside borders)
            doc.setFontSize(16);
            doc.text('Items', 15, y);
            y += 8;
            doc.setFontSize(12);
            // Table header
            doc.setFillColor(184, 134, 11);
            doc.setTextColor(255,255,255);
            doc.rect(15, y, 180, 10, 'F');
            doc.text('Item', 20, y+7);
            doc.text('Qty', 80, y+7);
            doc.text('Rate', 120, y+7);
            doc.text('Price', 160, y+7);
            doc.setTextColor(0,0,0);
            let tableY = y+10;
            // Table rows with inside borders
            items.forEach((row, idx) => {
                doc.rect(15, tableY, 180, 10);
                doc.line(60, tableY, 60, tableY+10); // Item|Qty
                doc.line(100, tableY, 100, tableY+10); // Qty|Rate
                doc.line(140, tableY, 140, tableY+10); // Rate|Price
                doc.text(row.item, 20, tableY+7);
                doc.text(String(row.quantity), 80, tableY+7);
                doc.text(String(row.rate), 120, tableY+7);
                doc.text(String(row.price), 160, tableY+7);
                tableY += 10;
            });
            y = tableY + 5;
            // Bill Summary
            doc.setFontSize(14);
            doc.setFont('times', 'bold');
            doc.text('Bill Summary', 15, y);
            y += 7;
            doc.setFontSize(12);
            doc.setFont('times', 'normal');
            doc.text(`Total Amount: ₹${totalAmount}`, 15, y);
            y += 6;
            doc.text(`Discount: ${discount}%`, 15, y);
            y += 6;
            doc.text(`Discounted Amount: ₹${discountedAmount}`, 15, y);
            y += 6;
            doc.text(`GST: ${gst}%`, 15, y);
            y += 6;
            doc.setFont('times', 'bold');
            doc.setFontSize(18);
            doc.setTextColor(0, 128, 0);
            doc.text(`Final Bill: ₹${finalBill}`, 15, y);
            doc.setTextColor(0, 0, 0);
            doc.setFont('times', 'normal');
            doc.setFontSize(12);
            y += 12;
            // Customer Info
            doc.text(`Customer Name: ${customerName}`, 15, y);
            y += 6;
            doc.text(`Mobile Number: ${mobileNumber}`, 15, y);
            y += 10;
            // Tagline in color
            doc.setFontSize(16);
            doc.setTextColor(184, 134, 11);
            doc.setFont('times', 'bolditalic');
            doc.text(tagline, 105, y, { align: 'center' });
            doc.setTextColor(0, 0, 0);
            doc.setFont('times', 'normal');
            // Save PDF
            doc.save(`${billNo}.pdf`);
            checkoutModal.style.display = 'none';
        }
        if (logoImg && logoImg.src && logoImg.src.startsWith('data:image')) {
            addLogoAndContinue(logoImg.src);
        } else if (logoImg && logoImg.src) {
            // Convert logo to base64
            const img = new window.Image();
            img.crossOrigin = 'Anonymous';
            img.onload = function() {
                const canvas = document.createElement('canvas');
                canvas.width = img.width;
                canvas.height = img.height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0);
                const dataURL = canvas.toDataURL('image/png');
                addLogoAndContinue(dataURL);
            };
            img.onerror = function() {
                addLogoAndContinue(null);
            };
            img.src = logoImg.src;
        } else {
            addLogoAndContinue(null);
        }
    });

    // Add initial row
    createCartRow();
});
