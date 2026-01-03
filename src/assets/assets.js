import basket_icon from './basket_icon.png'
import logo from './foodoo_logo.png'
import header_img from './header_img.png'
import search_icon from './search_icon.png'
import menu_1 from './menu_1.png'
import menu_2 from './menu_2.png'
import menu_3 from './menu_3.png'
import menu_4 from './menu_4.png'
import menu_5 from './menu_5.png'
import menu_6 from './menu_6.png'
import menu_7 from './menu_7.png'
import menu_8 from './menu_8.png'

import add_icon_white from './add_icon_white.png'
import add_icon_green from './add_icon_green.png'
import remove_icon_red from './remove_icon_red.png'
import app_store from './app_store.png'
import play_store from './play_store.png'
import linkedin_icon from './linkedin_icon.png'
import facebook_icon from './facebook_icon.png'
import twitter_icon from './twitter_icon.png'
import cross_icon from './cross_icon.png'
import selector_icon from './selector_icon.png'
import rating_starts from './rating_starts.png'
import profile_icon from './profile_icon.png'
import bag_icon from './bag_icon.png'
import logout_icon from './logout_icon.png'
import parcel_icon from './parcel_icon.png'
import checked from './checked.png'
import un_checked from './un_checked.png'

export const assets = {
    logo,
    basket_icon,
    header_img,
    search_icon,
    rating_starts,
    add_icon_green,
    add_icon_white,
    remove_icon_red,
    app_store,
    play_store,
    linkedin_icon,
    facebook_icon,
    twitter_icon,
    cross_icon,
    selector_icon,
    profile_icon,
    logout_icon,
    bag_icon,
    parcel_icon,
    checked,
    un_checked
}

export const menu_list = [
    {
        menu_name: "Salad",
        menu_image: menu_1
    },
    {
        menu_name: "Rolls",
        menu_image: menu_2
    },
    {
        menu_name: "Deserts",
        menu_image: menu_3
    },
    {
        menu_name: "Sandwich",
        menu_image: menu_4
    },
    {
        menu_name: "Cake",
        menu_image: menu_5
    },
    {
        menu_name: "Pure Veg",
        menu_image: menu_6
    },
    {
        menu_name: "Pasta",
        menu_image: menu_7
    },
    {
        menu_name: "Noodles",
        menu_image: menu_8
    }]

export const food_list = [
    {
        _id: "1",
        name: "Greek salad",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Fresh Greek salad with feta, olives, and crisp vegetables.",
        category: "Salad"
    },
    {
        _id: "2",
        name: "Veg salad",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
        price: 18,
        description: "Healthy vegetable salad bowl with avocado and greens.",
        category: "Salad"
    }, {
        _id: "3",
        name: "Clover Salad",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
        price: 16,
        description: "Nutritious clover salad with mixed herbs and dressing.",
        category: "Salad"
    }, {
        _id: "4",
        name: "Chicken Salad",
        image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
        price: 24,
        description: "Grilled chicken salad with fresh lettuce and tomatoes.",
        category: "Salad"
    }, {
        _id: "5",
        name: "Lasagna Rolls",
        image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=800&q=80",
        price: 14,
        description: "Cheesy lasagna rolls baked to perfection.",
        category: "Rolls"
    }, {
        _id: "6",
        name: "Peri Peri Rolls",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Spicy Peri Peri chicken rolls with veggies.",
        category: "Rolls"
    }, {
        _id: "7",
        name: "Chicken Rolls",
        image: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=800&q=80",
        price: 20,
        description: "Classic chicken spring rolls, crispy and delicious.",
        category: "Rolls"
    }, {
        _id: "8",
        name: "Veg Rolls",
        image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=80",
        price: 15,
        description: "Vegetarian rolls packed with fresh filling.",
        category: "Rolls"
    }, {
        _id: "9",
        name: "Ripple Ice Cream",
        image: "https://images.unsplash.com/photo-1576506295286-5cda18df43e7?auto=format&fit=crop&w=800&q=80",
        price: 14,
        description: "Creamy ripple ice cream with chocolate swirls.",
        category: "Deserts"
    }, {
        _id: "10",
        name: "Fruit Ice Cream",
        image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
        price: 22,
        description: "Refreshing fruit ice cream made with real berries.",
        category: "Deserts"
    }, {
        _id: "11",
        name: "Jar Ice Cream",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
        price: 10,
        description: "Delightful ice cream served in a mason jar.",
        category: "Deserts"
    }, {
        _id: "12",
        name: "Vanilla Ice Cream",
        image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Classic vanilla ice cream scoops.",
        category: "Deserts"
    },
    {
        _id: "13",
        name: "Chicken Sandwich",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Grilled chicken sandwich with fresh lettuce.",
        category: "Sandwich"
    },
    {
        _id: "14",
        name: "Vegan Sandwich",
        image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=800&q=80",
        price: 18,
        description: "Plant-based vegan sandwich with avocado.",
        category: "Sandwich"
    }, {
        _id: "15",
        name: "Grilled Sandwich",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
        price: 16,
        description: "Crispy grilled cheese sandwich.",
        category: "Sandwich"
    }, {
        _id: "16",
        name: "Bread Sandwich",
        image: "https://images.unsplash.com/photo-1481070414801-51fd732d7184?auto=format&fit=crop&w=800&q=80",
        price: 24,
        description: "Simple and tasty bread sandwich.",
        category: "Sandwich"
    }, {
        _id: "17",
        name: "Cup Cake",
        image: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&w=800&q=80",
        price: 14,
        description: "Sweet cupcake with frosting.",
        category: "Cake"
    }, {
        _id: "18",
        name: "Vegan Cake",
        image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Delicious vegan chocolate cake.",
        category: "Cake"
    }, {
        _id: "19",
        name: "Butterscotch Cake",
        image: "https://images.unsplash.com/photo-1627881763460-d3119b54de38?auto=format&fit=crop&w=800&q=80",
        price: 20,
        description: "Rich butterscotch cake slice.",
        category: "Cake"
    }, {
        _id: "20",
        name: "Sliced Cake",
        image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&w=800&q=80",
        price: 15,
        description: "Freshly sliced pound cake.",
        category: "Cake"
    }, {
        _id: "21",
        name: "Garlic Mushroom ",
        image: "https://images.unsplash.com/photo-1625944230945-1b7dd3b94998?auto=format&fit=crop&w=800&q=80",
        price: 14,
        description: "Sautéed garlic mushrooms.",
        category: "Pure Veg"
    }, {
        _id: "22",
        name: "Fried Cauliflower",
        image: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&w=800&q=80",
        price: 22,
        description: "Gobi Manchurian - fried cauliflower.",
        category: "Pure Veg"
    }, {
        _id: "23",
        name: "Mix Veg Pulao",
        image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=800&q=80",
        price: 10,
        description: "Aromatic vegetable rice pulao.",
        category: "Pure Veg"
    }, {
        _id: "24",
        name: "Rice Zucchini",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Healthy rice with zucchini and herbs.",
        category: "Pure Veg"
    },
    {
        _id: "25",
        name: "Cheese Pasta",
        image: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Creamy cheese pasta.",
        category: "Pasta"
    },
    {
        _id: "26",
        name: "Tomato Pasta",
        image: "https://images.unsplash.com/photo-1626844131082-256783844137?auto=format&fit=crop&w=800&q=80",
        price: 18,
        description: "Tangy tomato basil pasta.",
        category: "Pasta"
    }, {
        _id: "27",
        name: "Creamy Pasta",
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=800&q=80",
        price: 16,
        description: "Rich creamy Alfredo pasta.",
        category: "Pasta"
    }, {
        _id: "28",
        name: "Chicken Pasta",
        image: "https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?auto=format&fit=crop&w=800&q=80",
        price: 24,
        description: "Pasta with grilled chicken breast.",
        category: "Pasta"
    }, {
        _id: "29",
        name: "Buttter Noodles",
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80",
        price: 14,
        description: "Simple butter noodles with herbs.",
        category: "Noodles"
    }, {
        _id: "30",
        name: "Veg Noodles",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
        price: 12,
        description: "Stir-fried vegetable noodles.",
        category: "Noodles"
    }, {
        _id: "31",
        name: "Somen Noodles",
        image: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=800&q=80",
        price: 20,
        description: "Japanese Somen noodles.",
        category: "Noodles"
    }, {
        _id: "32",
        name: "Cooked Noodles",
        image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
        price: 15,
        description: "Hot cooked noodles bowl.",
        category: "Noodles"
    }
]
