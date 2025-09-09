(function() {
    'use strict';

    // Sample recipe data
    const sampleRecipe = {
        name: "Classic Chocolate Chip Cookies",
        prepTime: 15,
        cookTime: 12,
        servings: 24,
        ingredients: [
            "2¼ cups all-purpose flour",
            "1 tsp baking soda",
            "1 tsp salt",
            "1 cup butter, softened",
            "¾ cup granulated sugar",
            "¾ cup packed brown sugar",
            "2 large eggs",
            "2 tsp vanilla extract",
            "2 cups chocolate chips"
        ],
        instructions: [
            "Preheat oven to 375°F (190°C).",
            "In a medium bowl, whisk together flour, baking soda, and salt. Set aside.",
            "In a large bowl, cream together softened butter and both sugars until light and fluffy.",
            "Beat in eggs one at a time, then stir in vanilla extract.",
            "Gradually mix in the flour mixture until just combined.",
            "Fold in chocolate chips.",
            "Drop rounded tablespoons of dough onto ungreased baking sheets.",
            "Bake for 9-11 minutes or until golden brown around edges.",
            "Cool on baking sheet for 5 minutes before removing to wire rack."
        ]
    };

    // DOM element references
    const elements = {
        recipeForm: document.getElementById('recipe-form'),
        recipeName: document.getElementById('recipe-name'),
        prepTime: document.getElementById('prep-time'),
        cookTime: document.getElementById('cook-time'),
        servings: document.getElementById('servings'),
        ingredientsContainer: document.getElementById('ingredients-container'),
        instructionsContainer: document.getElementById('instructions-container'),
        addIngredientBtn: document.getElementById('add-ingredient'),
        addInstructionBtn: document.getElementById('add-instruction'),
        resetSampleBtn: document.getElementById('reset-sample'),
        printCardBtn: document.getElementById('print-card'),
        themeSelect: document.getElementById('theme'),
        recipeCard: document.getElementById('recipe-card'),
        previewName: document.getElementById('preview-name'),
        previewPrep: document.getElementById('preview-prep'),
        previewCook: document.getElementById('preview-cook'),
        previewTotal: document.getElementById('preview-total'),
        previewServings: document.getElementById('preview-servings'),
        previewIngredients: document.getElementById('preview-ingredients'),
        previewInstructions: document.getElementById('preview-instructions')
    };

    // Initialize the application
    function init() {
        loadSampleRecipe();
        bindEvents();
        updatePreview();
    }

    // Event bindings
    function bindEvents() {
        // Form input events for live preview
        elements.recipeName.addEventListener('input', updatePreview);
        elements.prepTime.addEventListener('input', updatePreview);
        elements.cookTime.addEventListener('input', updatePreview);
        elements.servings.addEventListener('input', updatePreview);

        // Dynamic list events
        elements.addIngredientBtn.addEventListener('click', () => addIngredient());
        elements.addInstructionBtn.addEventListener('click', () => addInstruction());

        // Button events
        elements.resetSampleBtn.addEventListener('click', loadSampleRecipe);
        elements.printCardBtn.addEventListener('click', printRecipeCard);
        elements.themeSelect.addEventListener('change', changeTheme);

        // Listen for dynamic input changes
        elements.ingredientsContainer.addEventListener('input', updatePreview);
        elements.instructionsContainer.addEventListener('input', updatePreview);

        // Handle remove button clicks
        elements.ingredientsContainer.addEventListener('click', handleRemoveClick);
        elements.instructionsContainer.addEventListener('click', handleRemoveClick);

        // Keyboard accessibility for dynamic lists
        elements.ingredientsContainer.addEventListener('keydown', handleKeyboardNavigation);
        elements.instructionsContainer.addEventListener('keydown', handleKeyboardNavigation);
    }

    // Load sample recipe data
    function loadSampleRecipe() {
        elements.recipeName.value = sampleRecipe.name;
        elements.prepTime.value = sampleRecipe.prepTime;
        elements.cookTime.value = sampleRecipe.cookTime;
        elements.servings.value = sampleRecipe.servings;

        // Clear existing ingredients and instructions
        elements.ingredientsContainer.innerHTML = '';
        elements.instructionsContainer.innerHTML = '';

        // Add sample ingredients
        sampleRecipe.ingredients.forEach(ingredient => {
            addIngredient(ingredient);
        });

        // Add sample instructions
        sampleRecipe.instructions.forEach(instruction => {
            addInstruction(instruction);
        });

        updatePreview();
    }

    // Add ingredient input field
    function addIngredient(value = '') {
        const ingredientDiv = document.createElement('div');
        ingredientDiv.className = 'dynamic-item';
        
        ingredientDiv.innerHTML = `
            <input type="text" class="ingredient-input" placeholder="Enter ingredient" value="${value}">
            <button type="button" class="remove-btn" aria-label="Remove ingredient">×</button>
        `;

        elements.ingredientsContainer.appendChild(ingredientDiv);
        
        // Focus on the new input
        const newInput = ingredientDiv.querySelector('.ingredient-input');
        if (!value) {
            newInput.focus();
        }
        
        // Add event listener for live update
        newInput.addEventListener('input', updatePreview);
        
        updatePreview();
    }

    // Add instruction input field
    function addInstruction(value = '') {
        const instructionDiv = document.createElement('div');
        instructionDiv.className = 'dynamic-item';
        
        instructionDiv.innerHTML = `
            <textarea class="instruction-input" placeholder="Enter instruction step" rows="2">${value}</textarea>
            <button type="button" class="remove-btn" aria-label="Remove instruction">×</button>
        `;

        elements.instructionsContainer.appendChild(instructionDiv);
        
        // Focus on the new textarea
        const newTextarea = instructionDiv.querySelector('.instruction-input');
        if (!value) {
            newTextarea.focus();
        }
        
        // Add event listener for live update
        newTextarea.addEventListener('input', updatePreview);
        
        updatePreview();
    }

    // Handle remove button clicks
    function handleRemoveClick(event) {
        if (event.target.classList.contains('remove-btn')) {
            const dynamicItem = event.target.closest('.dynamic-item');
            const container = event.target.closest('.dynamic-list-container');
            
            // Ensure at least one input remains
            if (container.children.length > 1) {
                dynamicItem.remove();
                updatePreview();
            } else {
                // Clear the input instead of removing if it's the last one
                const input = dynamicItem.querySelector('input, textarea');
                if (input) {
                    input.value = '';
                    updatePreview();
                }
            }
        }
    }

    // Handle keyboard navigation
    function handleKeyboardNavigation(event) {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            const container = event.target.closest('.dynamic-list-container');
            
            if (container.id === 'ingredients-container') {
                addIngredient();
            } else if (container.id === 'instructions-container') {
                addInstruction();
            }
        }
    }

    // Update the recipe card preview
    function updatePreview() {
        // Update basic info
        const name = elements.recipeName.value.trim() || 'Recipe Name';
        const prepTime = parseInt(elements.prepTime.value) || 0;
        const cookTime = parseInt(elements.cookTime.value) || 0;
        const servings = parseInt(elements.servings.value) || 0;
        const totalTime = prepTime + cookTime;

        elements.previewName.textContent = name;
        elements.previewPrep.textContent = prepTime;
        elements.previewCook.textContent = cookTime;
        elements.previewTotal.textContent = totalTime;
        elements.previewServings.textContent = servings;

        // Update ingredients
        const ingredients = Array.from(elements.ingredientsContainer.querySelectorAll('.ingredient-input'))
            .map(input => input.value.trim())
            .filter(value => value !== '');

        if (ingredients.length === 0) {
            elements.previewIngredients.innerHTML = '<li>No ingredients added yet</li>';
        } else {
            elements.previewIngredients.innerHTML = ingredients
                .map(ingredient => `<li>${escapeHtml(ingredient)}</li>`)
                .join('');
        }

        // Update instructions
        const instructions = Array.from(elements.instructionsContainer.querySelectorAll('.instruction-input'))
            .map(input => input.value.trim())
            .filter(value => value !== '');

        if (instructions.length === 0) {
            elements.previewInstructions.innerHTML = '<li>No instructions added yet</li>';
        } else {
            elements.previewInstructions.innerHTML = instructions
                .map(instruction => `<li>${escapeHtml(instruction)}</li>`)
                .join('');
        }
    }

    // Change theme
    function changeTheme() {
        const selectedTheme = elements.themeSelect.value;
        
        // Remove existing theme classes
        elements.recipeCard.classList.remove('classic', 'modern', 'rustic');
        
        // Add selected theme class (classic is default, no class needed)
        if (selectedTheme !== 'classic') {
            elements.recipeCard.classList.add(selectedTheme);
        }
    }

    // Print recipe card
    function printRecipeCard() {
        // Ensure preview is up to date
        updatePreview();
        
        // Check if there's content to print
        const hasContent = elements.recipeName.value.trim() !== '' ||
                          elements.previewIngredients.children.length > 0 ||
                          elements.previewInstructions.children.length > 0;
        
        if (!hasContent) {
            alert('Please add some recipe content before printing.');
            return;
        }

        // Trigger print dialog
        window.print();
    }

    // Utility function to escape HTML
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Validate form inputs
    function validateInputs() {
        const inputs = elements.recipeForm.querySelectorAll('input[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
            } else {
                input.classList.remove('error');
            }
        });

        return isValid;
    }

    // Auto-resize textareas
    function autoResizeTextareas() {
        const textareas = document.querySelectorAll('.instruction-input');
        textareas.forEach(textarea => {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        });
    }

    // Add auto-resize functionality to instruction textareas
    elements.instructionsContainer.addEventListener('input', function(event) {
        if (event.target.classList.contains('instruction-input')) {
            event.target.style.height = 'auto';
            event.target.style.height = event.target.scrollHeight + 'px';
        }
    });

    // Initialize the application when DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose some functions globally for debugging (optional)
    window.RecipeCard = {
        updatePreview,
        loadSampleRecipe,
        addIngredient,
        addInstruction
    };

})();