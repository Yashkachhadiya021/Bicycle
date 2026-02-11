from django.shortcuts import render

def Home(request):
    context = {
        'products': [
            {'name': 'Adventure Bike Pro', 'price': 299, 'image': 'https://placehold.co/400x300?text=Bike', 'id': 1},
            {'name': 'Fabric Building Blocks', 'price': 49, 'image': 'https://placehold.co/400x300?text=Blocks', 'id': 2},
            {'name': 'Kids Explorer Bike', 'price': 199, 'image': 'https://placehold.co/400x300?text=Explorer', 'id': 3},
            {'name': 'Wooden Wonder Car', 'price': 79, 'image': 'https://placehold.co/400x300?text=Car', 'id': 4},
        ],
        'timeline': [
            {'year': '2015', 'title': 'The Beginning', 'desc': 'Founded with a mission to inspire kids.', 'color': 'bg-yellow-400', 'icon': '★'},
            {'year': '2018', 'title': 'Community First', 'desc': 'Reached 10,000 happy families.', 'color': 'bg-blue-400', 'icon': '👥'},
            {'year': '2021', 'title': 'Award Winning', 'desc': 'Best outdoor toys award winner.', 'color': 'bg-green-400', 'icon': '🏆'},
            {'year': '2026', 'title': 'Making Memories', 'desc': 'Over 100k products sold worldwide.', 'color': 'bg-pink-400', 'icon': '❤'},
        ],
        'stats': [
            {'number': '100K+', 'label': 'Happy Customers'},
            {'number': '50+', 'label': 'Products'},
            {'number': '15+', 'label': 'Years Active'},
            {'number': '99%', 'label': 'Satisfaction Rate'},
        ]
    }
    return render(request, 'home.html', context)