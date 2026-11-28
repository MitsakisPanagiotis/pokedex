import random

from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import render
from django.views import View, generic

from .models import Ability, Area, Encounter, Move, Pokemon, PokemonAbility, PokemonMove


class HomeView(View):
    template_name = "pages/index.html"

    def get(self, request):
        return render(request, self.template_name)


class PokemonListView(generic.list.ListView):
    context_object_name = "pokemon_list"
    model = Pokemon
    template_name = "pages/pokemon_list.html"


class PokemonDetailsView(generic.detail.DetailView):
    model = Pokemon
    template_name = "pages/pokemon_details.html"

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        pokemon = context["pokemon"]
        context["abilities"] = self.object.pokemonability_set.all()
        return context

    def get_queryset(self):
        return Pokemon.objects.prefetch_related("pokemonability_set__ability")


class AbilityDetailsView(generic.detail.DetailView):
    model = Ability
    template_name = "pages/ability_details.html"

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        ability = context["ability"]
        context["pokemon"] = self.object.pokemon_set.all()
        return context

    def get_queryset(self):
        return Ability.objects.prefetch_related("pokemon_set")


class MoveDetailsView(generic.detail.DetailView):
    model = Move
    template_name = "pages/move_details.html"

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        move = context["move"]
        context["pokemon"] = self.object.pokemon_set.all()
        return context

    def get_queryset(self):
        return Move.objects.prefetch_related("pokemon_set")


class AreaDetailsView(generic.detail.DetailView):
    model = Area
    template_name = "pages/area_details.html"

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        area = context["area"]
        context["pokemon"] = self.object.pokemon_set.all()
        return context

    def get_queryset(self):
        return Area.objects.prefetch_related("pokemon_set")


class AboutView(View):
    template_name = "pages/about.html"

    def get(self, request):
        upper_bound = Pokemon.objects.count()
        return render(
            request,
            self.template_name,
            {"pokemon": Pokemon.objects.get(id=random.randint(1, upper_bound))},
        )


class ConfigView(View):
    def get(self, request):
        return JsonResponse(
            {"APPLICATION_ID": settings.APPLICATION_ID, "SEARCH_API_KEY": settings.SEARCH_API_KEY}
        )
