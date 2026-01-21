from django.urls import path
from .views import TaskListCreateView, TaskDetailView

urlpatterns = [
    path('', TaskListCreateView.as_view()),          # GET, POST
    path('<int:id>/', TaskDetailView.as_view()),     # PUT, DELETE
]
